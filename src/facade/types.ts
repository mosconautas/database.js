import { NestedKeyOf, Primitive } from "@mosconautas/types";
import { Where } from "./where";

export type Predicate<TEntity> = Array<Where<TEntity>>;
export type Sort<TEntity> = Array<NestedKeyOf<TEntity> | [NestedKeyOf<TEntity>, "asc" | "desc"]>;
export type MatchKeysAndValues<T> = { [key in NestedKeyOf<T>]?: Primitive | Date };

export interface Filter<TEntity> {
    where?: Predicate<TEntity>;
    orderBy?: Sort<TEntity>;
}

export interface FilterMany<TEntity> extends Filter<TEntity> {
    /** @description max result is 100 or ignoreMaxResult: true */
    pageSize?: number;
    ignoreMaxResult?: boolean;
}

export interface FilterPage<TEntity> extends FilterMany<TEntity> {
    page?: number;
    pageToken?: string;
    direction?: "next" | "back";
}

export interface Context {
    merge?: boolean;
    isCreate?: boolean;
}
