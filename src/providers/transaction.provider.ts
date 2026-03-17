import { AsyncLocalStorage } from "node:async_hooks";
import { ITransaction } from "../unit-of-work";

export interface ITransactionContext<TSession = any> {
    transaction?: ITransaction<TSession>;
}

export class TransactionContext {
    public static get<TSession>(): ITransaction<TSession> | null {
        return TransactionProvider.getStore()?.transaction ?? null;
    }

    public static hasSession(): boolean {
        return this.get() !== null;
    }
}

export const TransactionProvider = new AsyncLocalStorage<ITransactionContext>();
