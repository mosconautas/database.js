export type Conditions =
    | "="
    | "=="
    | "!="
    | "<="
    | "<"
    | ">"
    | ">="
    | "in"
    | "not-in"
    | "contains"
    | "not-contains"
    | "like";
export type Where<K> = [K, Conditions, any][];
export type OrderBy<K> = [K, "asc" | "desc"][];

export interface Filter<T> {
    where?: Where<keyof T>;
    orderBy?: OrderBy<keyof T>;
}

export interface FilterMany<T> extends Filter<T> {
    /** @description max result is 100 */
    pageSize?: number;
}

export interface FilterPage<T> extends FilterMany<T> {
    page?: number;
}

export interface Page<T> {
    data: T[];
    total: number;
}

export interface IFindRepository<T = object> {
    find(filter?: FilterMany<T>): Promise<T[]>;
}

export interface IFindOneRepository<T = object> {
    findOne(filter: Filter<T> & { where: Where<keyof T> }): Promise<T | null>;
}

export interface IFindByIdRepository<T = object> {
    findById(id: string | number): Promise<T | null>;
    findById(ids: Array<string | number>): Promise<T[]>;
}

export interface IFindPageRepository<T = object> {
    paginate(filter?: FilterPage<T>): Promise<Page<T>>;
}

export interface ICreateRepository<T extends { id: string | number }> {
    create(entity: T, context?: any): Promise<{ created: boolean; entity: T }>;
}

export interface IUpdateRepository<T extends { id: string | number }> {
    update(entity: T, context?: any): Promise<{ updated: boolean; entity: T }>;
}

export interface IDeleteRepository<T> {
    delete(entity: T, context?: any): Promise<{ deleted: boolean; entity: T }>;
}

export interface IDeleteByIdRepository {
    deleteById(id: string | number): Promise<boolean>;
    deleteById(ids: Array<string | number>): Promise<boolean[]>;
}

export interface IWriteRepository<T extends { id: string | number }>
    extends ICreateRepository<T>,
        IUpdateRepository<T>,
        IDeleteRepository<T>,
        IDeleteByIdRepository {}

export interface IReadRepository<T = object>
    extends IFindRepository<T>,
        IFindOneRepository<T>,
        IFindByIdRepository<T>,
        IFindPageRepository<T> {}

export interface IRepository<T extends { id: string | number }> extends IReadRepository<T>, IWriteRepository<T> {}
