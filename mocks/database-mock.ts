import { JestMock } from "@mosconautas/test";
import type { IDatabaseConfiguration } from "../src";

export class DatabaseInitializerMock<T> extends JestMock implements IDatabaseConfiguration<T> {
    public get initialize() {
        return this.that;
    }
}
