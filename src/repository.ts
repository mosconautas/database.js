import { Page } from "./common";
import { Context, Filter, FilterMany, FilterPage, MatchKeysAndValues, Predicate } from "./facade";

export interface IFindRepository<TEntity = object> {
    find(filter?: FilterMany<TEntity>): Promise<TEntity[]>;
}

export interface ICursorRepository<TEntity = object> {
    stream(filter?: FilterMany<TEntity> & { where: Predicate<TEntity> }): AsyncGenerator<TEntity>;
    batch(filter?: FilterMany<TEntity>): AsyncGenerator<TEntity[]>;
}

export interface IFindOneRepository<TEntity = object> {
    findOne(filter: Filter<TEntity> & { where: Predicate<TEntity> }): Promise<TEntity | null>;
}

export interface IFindByIdRepository<TEntity = object> {
    findById(id: string | number): Promise<TEntity | null>;
    findById(ids: Array<string | number>): Promise<TEntity[]>;
}

export interface IFindPageRepository<TEntity = object> {
    paginate(filter?: FilterPage<TEntity>): Promise<Page<TEntity>>;
}

export interface ICountRepository<TEntity> {
    count(filter?: Filter<TEntity>): Promise<number>;
}

export interface IInsertRepository<TEntity = object, TContext extends Context = Context> {
    insert(entity: TEntity, context?: TContext): Promise<TEntity>;
    insert(entities: TEntity[], context?: TContext): Promise<TEntity[]>;
}

export interface IUpdateRepository<TEntity = object, TContext extends Context = Context> {
    update(entity: TEntity, context?: TContext): Promise<TEntity>;
    update(entities: TEntity[], context?: TContext): Promise<TEntity[]>;
}

export interface ISetRepository<TEntity = object, TContext extends Context = Context> {
    set(
        predicate: Predicate<TEntity>,
        schema: MatchKeysAndValues<TEntity>,
        context?: TContext,
    ): Promise<{ total: number }>;
}

export interface IUpsertRepository<TEntity = object, TContext extends Context = Context> {
    upsert(entity: TEntity, context?: TContext): Promise<TEntity>;
    upsert(entities: TEntity[], context?: TContext): Promise<TEntity[]>;
}

export interface IDeleteRepository<TEntity = object, TContext extends Context = Context> {
    delete(predicate: Predicate<TEntity>, context?: TContext): Promise<{ total: number }>;
}

export interface IDeleteByIdRepository<TContext extends Context = Context> {
    deleteById(id: string | number, context?: TContext): Promise<boolean>;
    deleteById(ids: Array<string | number>, context?: TContext): Promise<boolean[]>;
}

export interface IWriteRepository<TEntity>
    extends
        IInsertRepository<TEntity>,
        IUpdateRepository<TEntity>,
        IDeleteRepository<TEntity>,
        IUpsertRepository<TEntity>,
        ISetRepository<TEntity>,
        IDeleteByIdRepository {}

export interface IReadRepository<TEntity = object>
    extends
        IFindRepository<TEntity>,
        ICountRepository<TEntity>,
        ICursorRepository<TEntity>,
        IFindOneRepository<TEntity>,
        IFindByIdRepository<TEntity>,
        IFindPageRepository<TEntity> {}

export interface IRepository<TEntity> extends IReadRepository<TEntity>, IWriteRepository<TEntity> {}
