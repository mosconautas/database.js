export type Primitive = string | number | boolean | bigint | symbol | null | undefined;
export type NestedKeyOf<T> = T extends Primitive
    ? never
    : T extends Array<infer U>
    ? NestedKeyOf<U>
    : {
          [K in keyof T & string]:
              | K
              | (NestedKeyOf<T[K]> extends infer P ? (P extends string ? `${K}.${P}` : never) : never);
      }[keyof T & string];

export type Operators = "or" | "||" | "and" | "&&";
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
export type Where<T> = Array<[NestedKeyOf<T>, Conditions, any] | Operators>;
export type OrderBy<T> = [NestedKeyOf<T>, "asc" | "desc"][];

export interface Filter<T> {
    where?: Where<T>;
    orderBy?: OrderBy<T>;
}

export interface FilterMany<T> extends Filter<T> {
    /** @description max result is 100 or ignoreMaxResult: true */
    pageSize?: number;
    ignoreMaxResult?: boolean;
}

export interface FilterPage<T> extends FilterMany<T> {
    page?: number;
    pageToken?: string;
}

export interface Page<T> {
    data: T[];
    total: number;
    pageToken?: string;
}

export interface IFindRepository<T = object> {
    find(filter?: FilterMany<T>): Promise<T[]>;
}

export interface ICursorRepository<T = object> {
    cursor(filter?: Filter<T> & { where: Where<T> }): AsyncGenerator<T>;
    cursor(filter?: FilterMany<T>): AsyncGenerator<T[]>;
}

export interface IFindOneRepository<T = object> {
    findOne(filter: Filter<T> & { where: Where<T> }): Promise<T | null>;
}

export interface IFindByIdRepository<T = object> {
    findById(id: string | number): Promise<T | null>;
    findById(ids: Array<string | number>): Promise<T[]>;
}

export interface IFindPageRepository<T = object> {
    paginate(filter?: FilterPage<T>): Promise<Page<T>>;
}

export interface IInsertRepository<T = object> {
    insert(entity: T, context?: any): Promise<{ inserted: boolean; entity: T }>;
    insert(entities: T[], context?: any): Promise<{ inserted: boolean; entity: T }[]>;
}

export interface IUpdateRepository<T = object> {
    update(entity: T, context?: any): Promise<{ updated: boolean; entity: T }>;
    update(entities: T[], context?: any): Promise<{ updated: boolean; entity: T }[]>;
}

export interface ISaveRepository<T = object> {
    save(entity: T, context?: any): Promise<{ saved: boolean; entity: T }>;
    save(entities: T[], context?: any): Promise<{ saved: boolean; entity: T }[]>;
}

export interface IDeleteRepository<T = object> {
    delete(entity: T, context?: any): Promise<{ deleted: boolean; entity: T }>;
    delete(entities: T[], context?: any): Promise<{ deleted: boolean; entity: T }[]>;
}

export interface IDeleteByIdRepository {
    deleteById(id: string | number): Promise<boolean>;
    deleteById(ids: Array<string | number>): Promise<boolean[]>;
}

export interface IWriteRepository<T>
    extends IInsertRepository<T>,
        IUpdateRepository<T>,
        IDeleteRepository<T>,
        ISaveRepository<T>,
        IDeleteByIdRepository {}

export interface IReadRepository<T = object>
    extends IFindRepository<T>,
        ICursorRepository<T>,
        IFindOneRepository<T>,
        IFindByIdRepository<T>,
        IFindPageRepository<T> {}

export interface IRepository<T> extends IReadRepository<T>, IWriteRepository<T> {}
