import { AsyncLocalStorage } from "node:async_hooks";

export interface ITransactionContext<TSession = any> {
    session?: TSession;
}

export class TransactionContext {
    public static get<TSession>(): TSession | null {
        return TransactionProvider.getStore()?.session ?? null;
    }

    public static hasSession(): boolean {
        return this.get() !== null;
    }
}

export const TransactionProvider = new AsyncLocalStorage<ITransactionContext>();
