export interface IDb<Client = any, Settings = any> extends IDatabase<Client, Settings> {}

export interface IDatabase<Client = any, Settings = any>
    extends IDatabaseGetter<Client>,
        IDatabaseInitializer<Settings> {}

export interface IDatabaseGetter<T> {
    get client(): T;
}

export interface IDatabaseInitializer<T = any> {
    initialize(settings: T): Promise<void>;
}
