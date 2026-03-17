import { Filter, FilterMany, FilterPage, MatchKeysAndValues, Page, Predicate } from "./facade";

export interface IFindRepository<T = object> {
    find(filter?: FilterMany<T>): Promise<T[]>;
}

export interface ICursorRepository<T = object> {
    cursor(filter?: Filter<T> & { where: Predicate<T> }): AsyncGenerator<T>;
    cursor(filter?: FilterMany<T>): AsyncGenerator<T[]>;
}

export interface IFindOneRepository<T = object> {
    findOne(filter: Filter<T> & { where: Predicate<T> }): Promise<T | null>;
}

export interface IFindByIdRepository<T = object> {
    findById(id: string | number): Promise<T | null>;
    findById(ids: Array<string | number>): Promise<T[]>;
}

export interface IFindPageRepository<T = object> {
    paginate(filter?: FilterPage<T>): Promise<Page<T>>;
}

export interface ICountRepository<T> {
    count(filter?: Filter<T>): Promise<number>;
}

export interface IInsertRepository<T = object> {
    insert(entity: T, context?: any): Promise<{ inserted: boolean; entity: T }>;
    insert(entities: T[], context?: any): Promise<{ inserted: boolean; entity: T }[]>;
}

export interface IUpdateRepository<T = object> {
    update(entity: T, context?: any): Promise<{ updated: boolean; entity: T }>;
    update(entities: T[], context?: any): Promise<{ updated: boolean; entity: T }[]>;
}

export interface ISetRepository<T = object> {
    set(
        predicate: Predicate<T>,
        schema: MatchKeysAndValues<T>,
        context?: any,
    ): Promise<{ updated: boolean; total: number }>;
}

export interface ISaveRepository<T = object> {
    save(entity: T, context?: any): Promise<{ saved: boolean; entity: T }>;
    save(entities: T[], context?: any): Promise<{ saved: boolean; entity: T }[]>;
}

export interface IDeleteRepository<T = object> {
    delete(predicate: Predicate<T>): Promise<{ total: number }>;
}

export interface IDeleteByIdRepository {
    deleteById(id: string | number): Promise<boolean>;
    deleteById(ids: Array<string | number>): Promise<boolean[]>;
}

export interface IWriteRepository<T>
    extends
        IInsertRepository<T>,
        IUpdateRepository<T>,
        IDeleteRepository<T>,
        ISaveRepository<T>,
        ISetRepository<T>,
        IDeleteByIdRepository {}

export interface IReadRepository<T = object>
    extends
        IFindRepository<T>,
        ICountRepository<T>,
        ICursorRepository<T>,
        IFindOneRepository<T>,
        IFindByIdRepository<T>,
        IFindPageRepository<T> {}

export interface IRepository<T> extends IReadRepository<T>, IWriteRepository<T> {}
