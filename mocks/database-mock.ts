import { JestMock } from "@mosconautas/test";
import type { IDatabaseInitializer } from "../src";

export class DatabaseInitializerMock<T> extends JestMock implements IDatabaseInitializer<T> {
    public get initialize() {
        return this.that;
    }
}
