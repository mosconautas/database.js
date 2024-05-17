import { IMapper } from "@mosconautas/data";
import { DateTimeFns } from "@mosconautas/time";
import { Filter, FilterMany, FilterPage, ICursorRepository, IFindPageRepository, Page, Where } from "../repository";

export abstract class RepositoryBase<T extends object, S extends object = any>
    implements ICursorRepository<T>, IFindPageRepository<T>
{
    constructor(protected readonly _mapper: IMapper<T, S>) {}

    public abstract paginate(filter?: FilterPage<T>): Promise<Page<T>>;

    public cursor(filter?: Filter<T> & { where: Where<keyof T> }): AsyncGenerator<T>;
    public cursor(filter?: FilterMany<T>): AsyncGenerator<T[]>;
    public async *cursor(filter?: FilterMany<T> | (Filter<T> & { where: Where<keyof T> })): AsyncGenerator<T | T[]> {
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

    protected _toEntity(schema: S, context?: object): T | Promise<T> {
        return this._mapper.toEntity(schema, context);
    }

    protected async _toJSON(entity: T, context?: object) {
        if ("updatedAt" in entity || "_updatedAt" in entity) {
            return Object.assign(await this._mapper.toJSON(entity, context), {
                updated_at: new DateTimeFns(),
            });
        }

        return this._mapper.toJSON(entity, context);
    }

    protected _resolvePageSize(filter?: FilterPage<T>) {
        const pageSize = Number.isNaN(filter?.pageSize) ? 50 : filter?.pageSize ?? 50;

        if (filter?.ignoreMaxResult) {
            return pageSize;
        }

        return Math.min(pageSize, 100);
    }
}
