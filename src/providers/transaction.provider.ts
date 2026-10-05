import { AsyncLocalStorage } from "node:async_hooks";
import { ITransaction } from "../unit-of-work";

export type ITransactionContext<TSession = any> = {
    [ref: string]: ITransaction<TSession>;
}

export class TransactionContext {
    public static get<TSession>(ref: string): ITransaction<TSession> | null {
        return TransactionProvider.getStore()?.[ref] ?? null;
    }

    public static hasSession(ref: string): boolean {
        return this.get(ref) !== null;
    }
}

export const TransactionProvider = new AsyncLocalStorage<ITransactionContext>();
