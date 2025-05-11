import { IMapper, IMapperWrapper } from "@mosconautas/data";
import { ArgumentNullException } from "@mosconautas/error";
import { DateTimeFns } from "@mosconautas/time";
import {
    Filter,
    FilterMany,
    FilterPage,
    ICursorRepository,
    IFindPageRepository,
    IWriteRepository,
    Page,
    Where,
} from "../repository";

export abstract class RepositoryBase<T extends object, S extends object = any>
    implements ICursorRepository<T>, IWriteRepository<T>, IFindPageRepository<T>, IMapper<T, S>
{
    constructor(protected readonly _mapper: IMapper<T, S> & IMapperWrapper<T, S>) {}

    public cursor(filter?: Filter<T> & { where: Where<T> }): AsyncGenerator<T>;
    public cursor(filter?: FilterMany<T>): AsyncGenerator<T[]>;
    public async *cursor(filter?: FilterMany<T> | (Filter<T> & { where: Where<T> })): AsyncGenerator<T | T[]> {
        let page = 0;

        while (true) {
            const { data } = await this.paginate(Object.assign({}, filter, { page: page++ }));

            if (filter !== undefined && Reflect.has(filter, "pageSize")) {
                yield data;
            } else {
                for (const entity of data) {
                    yield entity;
                }
            }

            const pageSize = filter ? Reflect.get(filter, "pageSize") ?? 50 : 50;
            if (data.length !== pageSize) {
                break;
            }
        }
    }

    public abstract insert(entity: T, context?: any): Promise<{ inserted: boolean; entity: T }>;
    public abstract insert(entities: T[], context?: any): Promise<{ inserted: boolean; entity: T }[]>;

    public abstract update(entity: T, context?: any): Promise<{ updated: boolean; entity: T }>;
    public abstract update(entities: T[], context?: any): Promise<{ updated: boolean; entity: T }[]>;

    public abstract delete(entity: T, context?: any): Promise<{ deleted: boolean; entity: T }>;
    public abstract delete(entities: T[], context?: any): Promise<{ deleted: boolean; entity: T }[]>;

    public abstract save(entity: T, context?: any): Promise<{ saved: boolean; entity: T }>;
    public abstract save(entities: T[], context?: any): Promise<{ saved: boolean; entity: T }[]>;

    public abstract deleteById(id: string | number): Promise<boolean>;
    public abstract deleteById(ids: Array<string | number>): Promise<boolean[]>;

    public abstract paginate(filter?: FilterPage<T>): Promise<Page<T>>;

    public async toJSON(entity: T, context?: object): Promise<S> {
        return this._mapper.toJSON(entity, context);
    }

    public async toEntity(schema: S, context?: object): Promise<T> {
        return this._mapper.toEntity(schema, context);
    }

    protected async _toEntity(schema: S, context?: object): Promise<T> {
        return this._mapper.toEntity(schema, context);
    }

    protected async _toJSON(entity: T, context?: object) {
        const schema = Object.assign(await this._mapper.toJSON(entity, context), {
            [this._mapper.wrapIdentifier("updatedAt")]: new DateTimeFns(),
        });

        if (context && Reflect.has(context, "isCreate")) {
            Reflect.set(schema, this._mapper.wrapIdentifier("createdAt"), new DateTimeFns());
        }

        return schema;
    }

    protected async _coerce<T = any, J = any>(
        value: T | T[],
        callbacks: { single?: (value: T) => Promise<J>; multiple?: (values: T[]) => Promise<J[]> }
    ): Promise<J | J[]> {
        if (Array.isArray(value)) {
            if (!callbacks.multiple) {
                throw new ArgumentNullException(
                    "repository/coerce/multiple",
                    "Callback for multiple values is required"
                );
            }

            return await callbacks.multiple(value);
        }

        if (!callbacks.single) {
            throw new ArgumentNullException("repository/coerce/single", "Callback for single value is required");
        }

        return await callbacks.single?.(value);
    }

    protected _resolvePageSize(filter?: FilterPage<T>) {
        const pageSize = Number.isNaN(filter?.pageSize) ? 50 : filter?.pageSize ?? 50;

        if (filter?.ignoreMaxResult) {
            return pageSize;
        }

        return Math.min(pageSize, 100);
    }
}
