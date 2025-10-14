import { JestMock } from "@mosconautas/test";
import type {
    ICursorRepository,
    IDeleteByIdRepository,
    IDeleteRepository,
    IFindByIdRepository,
    IFindOneRepository,
    IFindPageRepository,
    IFindRepository,
    IInsertRepository,
    IUpdateRepository,
} from "../src";

export class FindRepositoryMock extends JestMock implements IFindRepository {
    public get find() {
        return this.that;
    }
}

export class FindOneRepositoryMock extends JestMock implements IFindOneRepository {
    public get findOne() {
        return this.that;
    }
}


export class FindByIdRepositoryMock extends JestMock implements IFindByIdRepository {
    public get findById() {
        return this.that;
    }
}

export class CursorRepositoryMock extends JestMock implements ICursorRepository {
    public get cursor() {
        return this.that;
    }
}

export class FindPageRepositoryMock extends JestMock implements IFindPageRepository {
    public get paginate() {
        return this.that;
    }
}

export class CreateRepositoryMock<T extends { id: string | number }> extends JestMock implements IInsertRepository<T> {
    public get insert() {
        return this.that;
    }
}

export class UpdateRepositoryMock<T extends { id: string | number }> extends JestMock implements IUpdateRepository<T> {
    public get update() {
        return this.that;
    }
}

export class DeleteRepositoryMock<T> extends JestMock implements IDeleteRepository<T> {
    public get delete() {
        return this.that;
    }
}

export class DeleteByIdRepositoryMock extends JestMock implements IDeleteByIdRepository {
    public get deleteById() {
        return this.that;
    }
}
