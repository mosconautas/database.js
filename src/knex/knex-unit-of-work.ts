import type { Knex } from "knex";
import type { IUnitOfWork } from "../unit-of-work";

export class KnexUnitOfWork implements IUnitOfWork<Knex.Transaction> {
	private _transaction?: Knex.Transaction;
	public get transaction() {
		if (!this._transaction) {
			throw new Error("Unit of work not initialized");
		}

		return this._transaction;
	}

	public get isInitialized(): boolean {
		return this._transaction !== undefined && this._transaction !== null;
	}

	constructor(private readonly _knex: Knex) {}

	public async initialize(): Promise<void> {
		this._transaction = await this._knex.transaction();
	}

	public async commit(): Promise<void> {
		await this.transaction.commit();
	}

	public async rollback(): Promise<void> {
		await this.transaction.rollback();

		this._transaction = undefined;
	}
}
