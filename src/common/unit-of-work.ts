import { TransactionContext, TransactionProvider } from "../providers";
import { ITransactionFactory, IUnitOfWork } from "../unit-of-work";

export class UnitOfWork<TSession> implements IUnitOfWork {
    constructor(
        private readonly factory: ITransactionFactory<TSession>) {}

    public async run<R>(callback: () => Promise<R>): Promise<R> {
        const currentTransaction = TransactionContext.get<TSession>(this.factory.constructor.name);
        if (currentTransaction) {
            return callback();
        }

        const transaction = await this.factory.begin();
        return TransactionProvider.run({ transaction }, async () => {
            try {
                const result = await callback();

                await transaction.commit();

                return result;
            } catch (error) {
                await transaction.rollback();
                throw error;
            } finally {
                await transaction.end();
            }
        });
    }
}
