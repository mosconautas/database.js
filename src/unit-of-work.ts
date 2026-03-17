export interface ITransaction<TSession> {
    readonly session: TSession;

    commit(): Promise<void>;
    rollback(): Promise<void>;
    end(): Promise<void>;
}

export interface ITransactionFactory<TSession> {
    begin(): Promise<ITransaction<TSession>>;
}

export interface IUnitOfWork {
    run<R>(callback: () => Promise<R>): Promise<R>;
}
