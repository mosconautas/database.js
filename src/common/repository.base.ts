import { IMapper, IMapperWrapper } from "@mosconautas/data";
import { DateTimeFns } from "@mosconautas/time";
import { Context, FilterMany, FilterPage, MatchKeysAndValues, Predicate } from "../facade";
import { ICursorRepository, IFindPageRepository, IWriteRepository } from "../repository";
import { Page } from "./page";

export abstract class RepositoryBase<TEntity extends object, TSchema extends object = any>
    implements
        ICursorRepository<TEntity>,
        IWriteRepository<TEntity>,
        IFindPageRepository<TEntity>,
        IMapper<TEntity, TSchema>
{
    constructor(public readonly mapper: IMapper<TEntity, TSchema> & IMapperWrapper<TEntity, TSchema>) {}

    public async initialize(): Promise<void> {}

    public async *stream(filter?: FilterMany<TEntity> & { where: Predicate<TEntity> }): AsyncGenerator<TEntity> {
        for await (const page of this._pages(filter)) {
            yield* page.items;
        }
    }

    public async *batch(filter?: FilterMany<TEntity>): AsyncGenerator<TEntity[]> {
        return this._pages(filter);
    }

    public abstract insert(entity: TEntity, context?: Context): Promise<TEntity>;
    public abstract insert(entities: TEntity[], context?: Context): Promise<TEntity[]>;

    public abstract update(entity: TEntity, context?: Context): Promise<TEntity>;
    public abstract update(entities: TEntity[], context?: Context): Promise<TEntity[]>;

    public abstract set(
        predicate: Predicate<TEntity>,
        schema: MatchKeysAndValues<TEntity>,
        context?: Context,
    ): Promise<{ total: number }>;

    public abstract delete(predicate: Predicate<TEntity>, context?: Context): Promise<{ total: number }>;

    public abstract upsert(entity: TEntity, context?: Context): Promise<TEntity>;
    public abstract upsert(entities: TEntity[], context?: Context): Promise<TEntity[]>;

    public abstract deleteById(id: string | number, context?: Context): Promise<boolean>;
    public abstract deleteById(ids: Array<string | number>, context?: Context): Promise<boolean[]>;

    public abstract paginate(filter?: FilterPage<TEntity>): Promise<Page<TEntity>>;

    public async toJSON(entity: TEntity, context?: object): Promise<TSchema> {
        return this.mapper.toJSON(entity, context);
    }

    public async toEntity(schema: TSchema, context?: Context): Promise<TEntity> {
        return this.mapper.toEntity(schema, context);
    }

    protected async *_pages(filter?: FilterPage<TEntity>): AsyncGenerator<Page<TEntity>> {
        let _page = 0;

        while (true) {
            const page = await this.paginate({
                ...filter,
                page: _page++,
            });

            yield page;

            if (page.isLastPage) {
                break;
            }
        }
    }

    protected async _toEntity(schema: TSchema, context?: Context): Promise<TEntity> {
        return this.mapper.toEntity(schema, context);
    }

    protected async _toJSON(entity: TEntity, context?: Context) {
        const schema = Object.assign(await this.mapper.toJSON(entity, context), {
            [this.mapper.wrapIdentifier("updatedAt")]: new DateTimeFns(),
        });

        if (context?.isCreate) {
            Reflect.set(schema, this.mapper.wrapIdentifier("createdAt"), new DateTimeFns());
        }

        return schema;
    }

    protected _resolvePageSize(filter?: FilterPage<TEntity>) {
        const pageSize = Number.isNaN(filter?.pageSize) ? 50 : (filter?.pageSize ?? 50);

        if (filter?.ignoreMaxResult) {
            return pageSize;
        }

        return Math.min(pageSize, 100);
    }
}
