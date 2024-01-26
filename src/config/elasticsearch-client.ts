import type { Client, ClientOptions } from "@elastic/elasticsearch";

export class ElasticSearchClient {
    private static _instance: ElasticSearchClient;
    public static get instance() {
        if (!ElasticSearchClient._instance) {
            ElasticSearchClient._instance = new ElasticSearchClient();
        }

        return ElasticSearchClient._instance;
    }

    private _ref: Client | null;
    public get ref() {
        if (!this._ref) {
            throw new Error("ElasticSearch is not initialized");
        }

        return this._ref;
    }

    constructor() {
        this._ref = null;
    }

    public async initialize(settings: ClientOptions) {
        this._ref = await import("@elastic/elasticsearch").then(({ Client }) => new Client(settings));
    }
}
