import { JestMock } from "@mosconautas/test";
import type {
    IUnitOfWorkCanceler,
    IUnitOfWorkCommitter,
    IUnitOfWorkFactory,
    IUnitOfWorkInitializer,
    IUnitOfWorkRollback,
} from "../src";

export class UnitOfWorkInitializerMock<T> extends JestMock implements IUnitOfWorkInitializer<T> {
    public isInitialized = false;

    public get initialize() {
        return this.that.mockImplementation(() => {
            this.isInitialized = true;
        });
    }
}

export class UnitOfWorkFactoryMock<T> extends JestMock implements IUnitOfWorkFactory<T> {
    public get make() {
        return this.that;
    }
}

export class UnitOfWorkCommiterMock extends JestMock implements IUnitOfWorkCommitter {
    public get commit() {
        return this.that;
    }
}

export class UnitOfWorkRollbackMock extends JestMock implements IUnitOfWorkRollback {
    public get rollback() {
        return this.that;
    }
}

export class UnitOfWorkCancelerMock extends JestMock implements IUnitOfWorkCanceler {
    public get cancel() {
        return this.that;
    }
}
