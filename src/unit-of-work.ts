export interface IUnitOfWork<T = any>
    extends IUnitOfWorkInitializer<T>,
        IUnitOfWorkFactory<T>,
        IUnitOfWorkCommitter,
        IUnitOfWorkRollback,
        IUnitOfWorkCanceler {
    transaction: T;
}

export interface IUnitOfWorkInitializer<T> {
    get isInitialized(): boolean;

    initialize(): Promise<void>;
}

export interface IUnitOfWorkFactory<T> {
    make(): Promise<T>;
}

export interface IUnitOfWorkCommitter {
    commit(): Promise<void>;
}

export interface IUnitOfWorkRollback {
    rollback(): Promise<void>;
}

export interface IUnitOfWorkCanceler {
    cancel(): Promise<void>;
}
