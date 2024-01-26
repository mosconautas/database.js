import type { CollectionReference, DocumentData, Settings } from "@google-cloud/firestore";

export class FirestoreClient {
    private static _instance: FirestoreClient;
    public static get instance() {
        if (!FirestoreClient._instance) {
            FirestoreClient._instance = new FirestoreClient();
        }

        return FirestoreClient._instance;
    }

    private _ref: FirebaseFirestore.Firestore | null;
    public get ref() {
        if (!this._ref) {
            throw new Error("Firestore is not initialized");
        }

        return this._ref;
    }

    constructor() {
        this._ref = null;
    }

    public async initialize(settings?: Settings) {
        this._ref = await import("@google-cloud/firestore").then(({ Firestore }) => new Firestore(settings));
    }

    public collection<T = DocumentData>(path: string): CollectionReference<T> {
        return this.ref.collection(path) as CollectionReference<T>;
    }

    public batch() {
        return this.ref.batch();
    }
}
