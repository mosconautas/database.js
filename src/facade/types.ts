import { NestedKeyOf, Primitive } from "@mosconautas/types";

export type Bools = "or" | "||" | "and" | "&&" | "not" | "!";
export type ComparisonOperator =
    | "="
    | "=="
    | "!="
    | "<="
    | "<"
    | ">"
    | ">="
    | "in"
    | "match"
    | "is-null"
    | "contains"
    | "intersects"
    | "between";

export type Predicate<TEntity> = Array<[NestedKeyOf<TEntity>, ComparisonOperator, any] | Bools>;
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
