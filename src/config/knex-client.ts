import type { Knex } from "knex";

export class KnexClient {
    private static _instance: KnexClient;
    public static get instance() {
        if (!KnexClient._instance) {
            KnexClient._instance = new KnexClient();
        }

        return KnexClient._instance;
    }

    private _ref: Knex | null;
    public get ref() {
        if (!this._ref) {
            throw new Error("Firestore is not initialized");
        }

        return this._ref;
    }

    constructor() {
        this._ref = null;
    }

    public async initialize(config: string | Knex.Config<any>) {
        this._ref = await import("knex").then(({ default: knex }) => knex(config));
    }

    public table<T extends {} = any>(name: string): Knex.QueryBuilder<T> {
        return this.ref.table<T>(name);
    }
}
