import { ICaching } from "@mosconautas/caching";
import { makeMapper } from "@mosconautas/data";
import { CamelCaseConverter } from "@mosconautas/text";
import { Filter, FilterMany, MatchKeysAndValues, Page, Predicate } from "../facade";
import { IRepository } from "../repository";
import { RepositoryBase } from "./repository.base";

export class RepositoryCaching<T extends object, S extends object = any>
    extends RepositoryBase<T, S>
    implements IRepository<T>
{
    constructor(
        private readonly _caching: ICaching,
        private readonly _repository: IRepository<T>,
    ) {
        super(makeMapper(CamelCaseConverter));
    }

    public find(_?: FilterMany<T> | undefined): Promise<T[]> {
        const key = `${this._repository.constructor.name}:find:${JSON.stringify(arguments[0] ?? {})}`;

        return this._caching.wrap(
            key,
            () => this._repository.find.call<any, any[], any>(this._repository, ...arguments),
            { timeToLiveInSeconds: 300 },
        );
    }

    public findOne(_: Filter<T> & { where: Predicate<T> }): Promise<T | null> {
        const key = `${this._repository.constructor.name}:findOne:${JSON.stringify(arguments[0] ?? {})}`;

        return this._caching.wrap(
            key,
            () => this._repository.findOne.call<any, any[], any>(this._repository, ...arguments),
            { timeToLiveInSeconds: 300 },
        );
    }

    public async findById(id: string | number): Promise<T | null>;
    public async findById(ids: Array<string | number>): Promise<T[]>;
    public async findById(): Promise<T[] | T | null> {
        if (Array.isArray(arguments[0])) {
            const entities = await Promise.all(arguments[0].map((id: string | number) => this.findById(id)));

            return entities.filter((entity) => entity !== null) as T[];
        }

        const key = `${this._repository.constructor.name}:${arguments[0]}`;

        return this._caching.wrap(key, () =>
            this._repository.findById.call<any, any[], any>(this._repository, ...arguments),
        );
    }

    public paginate(): Promise<Page<T>> {
        const key = `${this._repository.constructor.name}:paginate:${JSON.stringify(arguments[0] ?? {})}`;

        return this._caching.wrap(
            key,
            () => this._repository.paginate.call<any, any[], any>(this._repository, ...arguments),
            { timeToLiveInSeconds: 300 },
        );
    }

    public count(_: Filter<T>): Promise<number> {
        const key = `${this._repository.constructor.name}:count:${JSON.stringify(arguments[0] ?? {})}`;

        return this._caching.wrap(
            key,
            () => this._repository.count.call<any, any[], any>(this._repository, ...arguments),
            { timeToLiveInSeconds: 300 },
        );
    }

    public async insert(entity: T, context?: any): Promise<{ inserted: boolean; entity: T }>;
    public async insert(entities: T[], context?: any): Promise<{ inserted: boolean; entity: T }[]>;
    public async insert(): Promise<{ inserted: boolean; entity: T } | { inserted: boolean; entity: T }[]> {
        if (Array.isArray(arguments[0])) {
            return await Promise.all(arguments[0].map((entity: T) => this.insert(entity)));
        }

        const id = arguments[0].id;
        return this._caching
            .set(`${this._repository.constructor.name}:${id}`, arguments[0])
            .then(() => this._repository.insert.call<any, any[], any>(this._repository, ...arguments));
    }

    public async update(entity: T, context?: any): Promise<{ updated: boolean; entity: T }>;
    public async update(entities: T[], context?: any): Promise<{ updated: boolean; entity: T }[]>;
    public async update(): Promise<{ updated: boolean; entity: T } | { updated: boolean; entity: T }[]> {
        if (Array.isArray(arguments[0])) {
            return Promise.all(arguments[0].map((entity: T) => this.update(entity)));
        }

        const id = arguments[0].id;
        return this._caching
            .set(`${this._repository.constructor.name}:${id}`, arguments[0])
            .then(() => this._repository.update.call<any, any[], any>(this._repository, ...arguments));
    }

    public async set(
        predicate: Predicate<T>,
        schema: MatchKeysAndValues<T>,
        context?: any,
    ): Promise<{ updated: boolean; total: number }> {
        return this._repository.set.call<any, any[], any>(this._repository, ...arguments);
    }

    public async delete(predicate: Predicate<T>): Promise<{ total: number }> {
        return this._repository.delete.call<any, any[], any>(this._repository, ...arguments);
    }

    public async save(entity: T, context?: any): Promise<{ saved: boolean; entity: T }>;
    public async save(entities: T[], context?: any): Promise<{ saved: boolean; entity: T }[]>;
    public async save(): Promise<{ saved: boolean; entity: T } | { saved: boolean; entity: T }[]> {
        if (Array.isArray(arguments[0])) {
            return Promise.all(arguments[0].map((entity: T) => this.save(entity)));
        }

        const id = arguments[0].id;
        return this._caching
            .set(`${this._repository.constructor.name}:${id}`, arguments[0])
            .then(() => this._repository.save.call<any, any[], any>(this._repository, ...arguments));
    }

    public async deleteById(id: string | number): Promise<boolean>;
    public async deleteById(ids: Array<string | number>): Promise<boolean[]>;
    public async deleteById(): Promise<boolean | boolean[]> {
        if (Array.isArray(arguments[0])) {
            return Promise.all(arguments[0].map((id: string | number) => this.deleteById(id)));
        }

        const id = arguments[0];
        return this._caching
            .delete(`${this._repository.constructor.name}:${id}`)
            .then(() => this._repository.deleteById.call<any, any[], any>(this._repository, ...arguments));
    }
}
