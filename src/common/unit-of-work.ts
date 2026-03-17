import { TransactionProvider } from "../providers";
import { ITransactionFactory, IUnitOfWork } from "../unit-of-work";

export class UnitOfWork<TSession> implements IUnitOfWork {
    constructor(private readonly factory: ITransactionFactory<TSession>) {}

    public async run<R>(callback: () => Promise<R>): Promise<R> {
        const transaction = await this.factory.begin();

        return TransactionProvider.run({ session: transaction.session }, async () => {
            try {
                const result = await callback();

                await transaction.commit();
                return result;
            } catch (err) {
                await transaction.rollback();
                throw err;
            } finally {
                await transaction.end();
            }
        });
    }
}
