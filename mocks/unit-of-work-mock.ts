import { JestMock } from "@mosconautas/test";
import type {
    IUnitOfWorkBeing,
    IUnitOfWorkCanceler,
    IUnitOfWorkCommitter,
    IUnitOfWorkInitializer,
    IUnitOfWorkRollback,
} from "../src";

export class UnitOfWorkInitializerMock<T> extends JestMock implements IUnitOfWorkInitializer<T> {
    public iSBegined = false;

    public get begin() {
        return this.that.mockImplementation(() => {
            this.iSBegined = true;
        });
    }
}

export class UnitOfWorkFactoryMock<T> extends JestMock implements IUnitOfWorkBeing<T> {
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
