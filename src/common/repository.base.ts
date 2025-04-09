import { IMapper, IMapperWrapper } from "@mosconautas/data";
import { DateTimeFns } from "@mosconautas/time";
import { Filter, FilterMany, FilterPage, ICursorRepository, IFindPageRepository, Page, Where } from "../repository";

export abstract class RepositoryBase<T extends object, S extends object = any>
    implements ICursorRepository<T>, IFindPageRepository<T>, IMapper<T, S>
{
    constructor(protected readonly _mapper: IMapper<T, S> & IMapperWrapper<T, S>) {}

    public abstract paginate(filter?: FilterPage<T>): Promise<Page<T>>;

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

    protected _resolvePageSize(filter?: FilterPage<T>) {
        const pageSize = Number.isNaN(filter?.pageSize) ? 50 : filter?.pageSize ?? 50;

        if (filter?.ignoreMaxResult) {
            return pageSize;
        }

        return Math.min(pageSize, 100);
    }
}
