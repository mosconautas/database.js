import type { Knex } from "knex";
import { RepositoryBase } from "../common";
import type {
	Conditions,
	Filter,
	FilterMany,
	FilterPage,
	IReadRepository,
	IWriteRepository,
	Page,
} from "../repository";
import type { IUnitOfWork } from "../unit-of-work";
import { KnexMapper } from "./knex-mapper";

export class KnexRepository<T extends { id: string | number }, S extends { id: string | number }>
	extends RepositoryBase
	implements IReadRepository<T>, IWriteRepository<T>
{
	protected get query(): Knex.QueryBuilder {
		return this._context.clone();
	}

	constructor(
		protected readonly _mapper: KnexMapper<T, S>,
		protected readonly _context: Knex.QueryBuilder<S>,
		protected readonly _unitOfWork?: IUnitOfWork<Knex.Transaction>,
	) {
		super();

		if (!(this._mapper instanceof KnexMapper)) {
			throw new Error("Mapper must be an instance of KnexMapper");
		}
	}

	public async find(filter?: FilterMany<T>): Promise<T[]> {
		const pageSize = filter?.pageSize ? Math.min(filter?.pageSize, 100) : 50;
		const query = this.query.limit(pageSize);

		if (filter?.where) {
			for (const [key, operation, value] of filter.where) {
				query.where(...this._convertConditionToOperation(key, operation, value));
			}
		}

		if (filter?.orderBy) {
			for (const [key, direction] of filter.orderBy) {
				query.orderBy(this._mapper.wrapIdentifier<string>(key), direction);
			}
		}

		return await query.then((rows: any[]) => Promise.all(rows.map((row) => this._mapper.toEntity(row))));
	}

	public async findById(id: string | number): Promise<T | null>;
	public async findById(ids: Array<string | number>): Promise<T[]>;
	public async findById(ids: string | number | Array<string | number>): Promise<T | null | T[]> {
		if (Array.isArray(ids)) {
			return this.find({ where: [["id", "in", ids]] });
		}

		return await this.findOne({ where: [["id", "==", ids]] });
	}

	public async findOne(filter: Filter<T>): Promise<T | null> {
		const query = this.query.limit(1);

		if (filter.where) {
			for (const [key, operation, value] of filter.where) {
				query.where(...this._convertConditionToOperation(key, operation, value));
			}
		}

		return await query.then((rows: any[]) => {
			if (rows.length === 0) {
				return null;
			}

			return this._mapper.toEntity(rows[0]);
		});
	}

	public async paginate(input?: FilterPage<T>): Promise<Page<T>> {
		const page = Number.isNaN(input?.page) ? 0 : input?.page ?? 0;
		const pageSize = Math.min(Number.isNaN(input?.pageSize) ? 50 : input?.pageSize ?? 50, 100);

		const query = this.query.limit(pageSize);

		if (input?.where) {
			for (const [key, operation, value] of input.where) {
				query.where(...this._convertConditionToOperation(key, operation, value));
			}
		}

		if (input?.orderBy) {
			for (const [key, direction] of input.orderBy) {
				query.orderBy(this._mapper.wrapIdentifier(key), direction);
			}
		}

		const total = await query.clone().count();
		const data = await query
			.offset(page * pageSize)
			.then((rows: any[]) => Promise.all(rows.map((row) => this._mapper.toEntity(row))));

		return {
			data: data,
			total: total,
		};
	}

	public async create(entity: T): Promise<{ created: boolean; entity: T }> {
		const schema = await this._mapper.toJSON(entity);

		if (this._unitOfWork?.isInitialized) {
			await this.query.transacting(this._unitOfWork.transaction).insert(schema);

			return { created: true, entity: entity };
		}

		return await this.query.insert(schema).then((result) => {
			const changes: number = "rowCount" in result ? (result.rowCount as number) : result.length;

			return {
				entity: entity,
				created: changes > 0,
			};
		});
	}

	public async update(entity: T): Promise<{ updated: boolean; entity: T }> {
		const schema = await this._mapper.toJSON(entity);

		if (this._unitOfWork?.isInitialized) {
			return await this.query
				.transacting(this._unitOfWork.transaction)
				.where("id", entity.id.toString())
				.update(schema)
				.then(() => ({
					updated: true,
					entity: entity,
				}));
		}

		return await this.query
			.where("id", entity.id.toString())
			.update(schema)
			.then((result) => ({
				entity: entity,
				updated: result > 0,
			}));
	}

	public async delete(entity: T): Promise<{ deleted: boolean; entity: T }> {
		const deleted = await this._deleteById(entity.id);

		return {
			deleted: deleted,
			entity: entity,
		};
	}

	public async deleteById(id: string | number): Promise<boolean>;
	public async deleteById(ids: Array<string | number>): Promise<boolean[]>;
	public async deleteById(ids: string | number | Array<string | number>): Promise<boolean | boolean[]> {
		if (Array.isArray(ids)) {
			return await Promise.all(ids.map((i) => this._deleteById(i)));
		}

		return await this._deleteById(ids);
	}

	protected async _deleteById(id: string | number): Promise<boolean> {
		if (this._unitOfWork?.isInitialized) {
			return await this.query
				.transacting(this._unitOfWork.transaction)
				.where("id", id.toString())
				.delete()
				.then((result) => result > 0);
		}

		return await this.query
			.where("id", id.toString())
			.delete()
			.then((result) => result > 0);
	}

	protected _convertConditionToOperation(key: keyof T, operation: Conditions, value: any): [keyof S, any, any] {
		switch (operation) {
			case "=":
			case "==":
				return [this._mapper.wrapIdentifier(key), "=", value];
			case "!=":
				return [this._mapper.wrapIdentifier(key), "<>", value];
			case "<":
				return [this._mapper.wrapIdentifier(key), "<", value];
			case "<=":
				return [this._mapper.wrapIdentifier(key), "<=", value];
			case ">":
				return [this._mapper.wrapIdentifier(key), ">", value];
			case ">=":
				return [this._mapper.wrapIdentifier(key), ">=", value];
			case "in":
				return [this._mapper.wrapIdentifier(key), "in", value];
			case "not-in":
				return [this._mapper.wrapIdentifier(key), "not in", value];
			case "like":
				return [this._mapper.wrapIdentifier(key), "ilike", `%${value}%`];
			case "contains":
				return [this._mapper.wrapIdentifier(key), "@>", value];
			case "not-contains":
				return [this._mapper.wrapIdentifier(key), "@>", value];
			default:
				throw new Error(`Operation ${operation} not supported`);
		}
	}
}
