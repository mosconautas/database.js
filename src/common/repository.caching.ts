import { ICaching } from "@mosconautas/caching";
import { makeMapper } from "@mosconautas/data";
import { CamelCaseConverter } from "@mosconautas/text";
import { Filter, FilterMany, IRepository, Page, Where } from "../repository";
import { RepositoryBase } from "./repository.base";

export class RepositoryCaching<T extends object, S extends object = any>
    extends RepositoryBase<T, S>
    implements IRepository<T>
{
    constructor(private readonly _caching: ICaching, private readonly _repository: IRepository<T>) {
        super(makeMapper(CamelCaseConverter));
    }

    public find(filter?: FilterMany<T> | undefined): Promise<T[]> {
        const method = `${this._repository.constructor.name}.find`;
        const key = `${method}:${JSON.stringify(arguments)}`;

        return this._caching.wrap(key, () =>
            this._repository.find.call<any, any[], any>(this._repository, ...arguments)
        );
    }

    public async findOne(filter: Filter<T> & { where: Where<T> }): Promise<T | null> {
        const method = `${this._repository.constructor.name}.findOne`;
        const key = `${method}:${JSON.stringify(arguments)}`;

        return this._caching.wrap(key, () =>
            this._repository.findOne.call<any, any[], any>(this._repository, ...arguments)
        );
    }

    public async findById(id: string | number): Promise<T | null>;
    public async findById(ids: Array<string | number>): Promise<T[]>;
    public async findById(): Promise<T[] | T | null> {
        const method = `${this._repository.constructor.name}.findById`;
        const key = `${method}:${JSON.stringify(arguments)}`;

        return this._caching.wrap(key, () =>
            this._repository.findById.call<any, any[], any>(this._repository, ...arguments)
        );
    }

    public async paginate(): Promise<Page<T>> {
        const method = `${this._repository.constructor.name}.paginate`;
        const key = `${method}:${JSON.stringify(arguments)}`;

        return this._caching.wrap(key, () =>
            this._repository.paginate.call<any, any[], any>(this._repository, ...arguments)
        );
    }

    public async insert(entity: T, context?: any): Promise<{ inserted: boolean; entity: T }>;
    public async insert(entities: T[], context?: any): Promise<{ inserted: boolean; entity: T }[]>;
    public async insert(): Promise<{ inserted: boolean; entity: T } | { inserted: boolean; entity: T }[]> {
        return this._caching
            .clear()
            .then(() => this._repository.insert.call<any, any[], any>(this._repository, ...arguments));
    }

    public async update(entity: T, context?: any): Promise<{ updated: boolean; entity: T }>;
    public async update(entities: T[], context?: any): Promise<{ updated: boolean; entity: T }[]>;
    public async update(): Promise<{ updated: boolean; entity: T } | { updated: boolean; entity: T }[]> {
        return this._caching
            .clear()
            .then(() => this._repository.update.call<any, any[], any>(this._repository, ...arguments));
    }

    public async delete(entity: T, context?: any): Promise<{ deleted: boolean; entity: T }>;
    public async delete(entities: T[], context?: any): Promise<{ deleted: boolean; entity: T }[]>;
    public async delete(): Promise<{ deleted: boolean; entity: T } | { deleted: boolean; entity: T }[]> {
        return this._caching
            .clear()
            .then(() => this._repository.delete.call<any, any[], any>(this._repository, ...arguments));
    }

    public async save(entity: T, context?: any): Promise<{ saved: boolean; entity: T }>;
    public async save(entities: T[], context?: any): Promise<{ saved: boolean; entity: T }[]>;
    public async save(): Promise<{ saved: boolean; entity: T } | { saved: boolean; entity: T }[]> {
        return this._caching
            .clear()
            .then(() => this._repository.save.call<any, any[], any>(this._repository, ...arguments));
    }

    public async deleteById(id: string | number): Promise<boolean>;
    public async deleteById(ids: Array<string | number>): Promise<boolean[]>;
    public async deleteById(): Promise<boolean | boolean[]> {
        return this._caching
            .clear()
            .then(() => this._repository.deleteById.call<any, any[], any>(this._repository, ...arguments));
    }

    protected _insert(entity: T, context?: any): Promise<{ inserted: boolean; entity: T }> {
        throw new Error("Method not implemented.");
    }
    protected _update(entity: T, context?: any): Promise<{ updated: boolean; entity: T }> {
        throw new Error("Method not implemented.");
    }
    protected _upsert(entity: T, context?: any): Promise<{ saved: boolean; entity: T }> {
        throw new Error("Method not implemented.");
    }
    protected _delete(entity: T, context?: any): Promise<{ deleted: boolean; entity: T }> {
        throw new Error("Method not implemented.");
    }
    protected _deleteById(id: string | number): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    protected _insertes(entities: T[], context?: any): Promise<{ inserted: boolean; entity: T }[]> {
        throw new Error("Method not implemented.");
    }
    protected _updates(entities: T[], context?: any): Promise<{ updated: boolean; entity: T }[]> {
        throw new Error("Method not implemented.");
    }
    protected _upserts(entities: T[], context?: any): Promise<{ saved: boolean; entity: T }[]> {
        throw new Error("Method not implemented.");
    }
    protected _deletes(entities: T[], context?: any): Promise<{ deleted: boolean; entity: T }[]> {
        throw new Error("Method not implemented.");
    }
    protected _deleteByIds(id: Array<string | number>): Promise<boolean[]> {
        throw new Error("Method not implemented.");
    }
}
