export interface IUnitOfWork<T = any> extends IUnitOfWorkInitializer<T>, IUnitOfWorkCommiter, IUnitOfWorkRollbacker {
    transaction: T;
}

export interface IUnitOfWorkInitializer<T> {
    get isInitialized(): boolean;

    make(): Promise<T>;
    initialize(): Promise<void>;
}

export interface IUnitOfWorkCommiter {
    commit(): Promise<void>;
}

export interface IUnitOfWorkRollbacker {
    rollback(): Promise<void>;
}
