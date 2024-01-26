export interface IUnitOfWork<T = any> extends IUnitOfWorkInitializer, IUnitOfWorkCommiter, IUnitOfWorkRollbacker {
    transaction: T;
}

export interface IUnitOfWorkInitializer {
    get isInitialized(): boolean;

    initialize(): Promise<void>;
}

export interface IUnitOfWorkCommiter {
    commit(): Promise<void>;
}

export interface IUnitOfWorkRollbacker {
    rollback(): Promise<void>;
}
