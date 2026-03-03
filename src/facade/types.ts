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

export type Predicate<T> = Array<[NestedKeyOf<T>, ComparisonOperator, any] | Bools>;
export type Sort<T> = Array<NestedKeyOf<T> | [NestedKeyOf<T>, "asc" | "desc"]>;
export type MatchKeysAndValues<T> = { [key in NestedKeyOf<T>]?: Primitive | Date };

export interface Filter<T> {
    where?: Predicate<T>;
    orderBy?: Sort<T>;
}

export interface FilterMany<T> extends Filter<T> {
    /** @description max result is 100 or ignoreMaxResult: true */
    pageSize?: number;
    ignoreMaxResult?: boolean;
}

export interface FilterPage<T> extends FilterMany<T> {
    page?: number;
    pageToken?: string;
}

export interface Page<T> {
    data: T[];
    total: number;
    pageToken?: string;
}
