import { ICaching } from "@mosconautas/caching";
import { makeMapper } from "@mosconautas/data";
import { CamelCaseConverter } from "@mosconautas/text";
import { Context, Filter, FilterMany, Predicate } from "../facade";
import { IRepository } from "../repository";
import { Page } from "./page";
import { RepositoryBase } from "./repository.base";

export class RepositoryCaching<TEntity extends object, TSchema extends object = any>
    extends RepositoryBase<TEntity, TSchema>
    implements IRepository<TEntity>
{
    constructor(
        private readonly _caching: ICaching,
        private readonly _repository: IRepository<TEntity>,
    ) {
        super(makeMapper(CamelCaseConverter));
    }

    public find(_?: FilterMany<TEntity> | undefined): Promise<TEntity[]> {
        const key = `${this._repository.constructor.name}:find:${JSON.stringify(arguments[0] ?? {})}`;

        return this._caching.wrap(
            key,
            () => this._repository.find.call<any, any[], any>(this._repository, ...arguments),
            { timeToLiveInSeconds: 300 },
        );
    }

    public findOne(_: Filter<TEntity> & { where: Predicate<TEntity> }): Promise<TEntity | null> {
        const key = `${this._repository.constructor.name}:findOne:${JSON.stringify(arguments[0] ?? {})}`;

        return this._caching.wrap(
            key,
            () => this._repository.findOne.call<any, any[], any>(this._repository, ...arguments),
            { timeToLiveInSeconds: 300 },
        );
    }

    public async findById(id: string | number): Promise<TEntity | null>;
    public async findById(ids: Array<string | number>): Promise<TEntity[]>;
    public async findById(): Promise<TEntity[] | TEntity | null> {
        if (Array.isArray(arguments[0])) {
            const entities = await Promise.all(arguments[0].map((id: string | number) => this.findById(id)));

            return entities.filter((entity) => entity !== null) as TEntity[];
        }

        const key = `${this._repository.constructor.name}:${arguments[0]}`;

        return this._caching.wrap(key, () =>
            this._repository.findById.call<any, any[], any>(this._repository, ...arguments),
        );
    }

    public paginate(): Promise<Page<TEntity>> {
        const key = `${this._repository.constructor.name}:paginate:${JSON.stringify(arguments[0] ?? {})}`;

        return this._caching.wrap(
            key,
            () => this._repository.paginate.call<any, any[], any>(this._repository, ...arguments),
            { timeToLiveInSeconds: 300 },
        );
    }

    public count(_: Filter<TEntity>): Promise<number> {
        const key = `${this._repository.constructor.name}:count:${JSON.stringify(arguments[0] ?? {})}`;

        return this._caching.wrap(
            key,
            () => this._repository.count.call<any, any[], any>(this._repository, ...arguments),
            { timeToLiveInSeconds: 300 },
        );
    }

    public async insert(entity: TEntity, context?: Context): Promise<TEntity>;
    public async insert(entities: TEntity[], context?: Context): Promise<TEntity[]>;
    public async insert(): Promise<TEntity | TEntity[]> {
        if (Array.isArray(arguments[0])) {
            return await this._repository.insert
                .call<any, any[], any>(this._repository, ...arguments)
                .then((entities: any[]) =>
                    Promise.all(entities.map((entity: any) => this._caching.set(`${this._repository.constructor.name}:${entity.id}`, entity))).then(() => entities),
                );
        }

        const id = arguments[0].id;
        return this._caching
            .set(`${this._repository.constructor.name}:${id}`, arguments[0])
            .then(() => this._repository.insert.call<any, any[], any>(this._repository, ...arguments));
    }

    public async update(entity: TEntity, context?: Context): Promise<TEntity>;
    public async update(entities: TEntity[], context?: Context): Promise<TEntity[]>;
    public async update(): Promise<TEntity | TEntity[]> {
        if (Array.isArray(arguments[0])) {
            return await this._repository.update
                .call<any, any[], any>(this._repository, ...arguments)
                .then((entities: any[]) =>
                    Promise.all(entities.map((entity: any) => this._caching.set(`${this._repository.constructor.name}:${entity.id}`, entity))).then(() => entities),
                );
        }

        const id = arguments[0].id;
        return this._caching
            .set(`${this._repository.constructor.name}:${id}`, arguments[0])
            .then(() => this._repository.update.call<any, any[], any>(this._repository, ...arguments));
    }

    public async set(): Promise<{ total: number }> {
        return this._repository.set.call<any, any[], any>(this._repository, ...arguments);
    }

    public async delete(predicate: Predicate<TEntity>): Promise<{ total: number }> {
        return this._repository.delete.call<any, any[], any>(this._repository, ...arguments);
    }

    public async upsert(entity: TEntity, context?: Context): Promise<TEntity>;
    public async upsert(entities: TEntity[], context?: Context): Promise<TEntity[]>;
    public async upsert(): Promise<TEntity | TEntity[]> {
        if (Array.isArray(arguments[0])) {
            return await this._repository.upsert
                .call<any, any[], any>(this._repository, ...arguments)
                .then((entities: any[]) =>
                    Promise.all(entities.map((entity: any) => this._caching.set(`${this._repository.constructor.name}:${entity.id}`, entity))).then(() => entities),
                );
        }

        const id = arguments[0].id;
        return this._caching
            .set(`${this._repository.constructor.name}:${id}`, arguments[0])
            .then(() => this._repository.upsert.call<any, any[], any>(this._repository, ...arguments));
    }

    public async deleteById(id: string | number, context?: Context): Promise<boolean>;
    public async deleteById(ids: Array<string | number>, context?: Context): Promise<boolean[]>;
    public async deleteById(): Promise<boolean | boolean[]> {
        if (Array.isArray(arguments[0])) {
            return await Promise.all(arguments[0].map((id: string | number) => this.deleteById(id, arguments[1]))).then((results) =>
                Promise.all(
                    arguments[0].map((id: string | number) => this._caching.delete(`${this._repository.constructor.name}:${id}`)),
                ).then(() => results),
            );
        }

        const id = arguments[0];
        return this._caching
            .delete(`${this._repository.constructor.name}:${id}`)
            .then(() => this._repository.deleteById.call<any, any[], any>(this._repository, ...arguments));
    }
}
