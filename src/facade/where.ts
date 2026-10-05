import { NestedKeyOf } from "@mosconautas/types";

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

export type LogicalOperator = "and" | "or";

/** A single field predicate, e.g. `field = value`. */
export interface WhereCondition<TEntity> {
    field: NestedKeyOf<TEntity>;
    operator: ComparisonOperator;
    value: any;
}

/**
 * A group of {@link Where}s combined with `and`/`or`.
 *
 * Since `conditions` holds `Where`s rather than just `WhereCondition`s, a
 * group can contain other groups, allowing filters to be nested freely.
 */
export interface WhereGroup<TEntity> {
    operator: LogicalOperator;
    conditions: Array<Where<TEntity>>;
}

export type Where<TEntity> = WhereCondition<TEntity> | WhereGroup<TEntity>;

export const Where = {
    and<TEntity>(conditions: Array<Where<TEntity>>): WhereGroup<TEntity> {
        return { operator: "and", conditions };
    },

    or<TEntity>(conditions: Array<Where<TEntity>>): WhereGroup<TEntity> {
        return { operator: "or", conditions };
    },

    equals<TEntity>(field: NestedKeyOf<TEntity>, value: any): WhereCondition<TEntity> {
        return { field, operator: "=", value };
    },

    notEqual<TEntity>(field: NestedKeyOf<TEntity>, value: any): WhereCondition<TEntity> {
        return { field, operator: "!=", value };
    },

    lessThan<TEntity>(field: NestedKeyOf<TEntity>, value: any): WhereCondition<TEntity> {
        return { field, operator: "<", value };
    },

    lessThanOrEqual<TEntity>(field: NestedKeyOf<TEntity>, value: any): WhereCondition<TEntity> {
        return { field, operator: "<=", value };
    },

    greaterThan<TEntity>(field: NestedKeyOf<TEntity>, value: any): WhereCondition<TEntity> {
        return { field, operator: ">", value };
    },

    greaterThanOrEqual<TEntity>(field: NestedKeyOf<TEntity>, value: any): WhereCondition<TEntity> {
        return { field, operator: ">=", value };
    },

    in<TEntity>(field: NestedKeyOf<TEntity>, value: any[]): WhereCondition<TEntity> {
        return { field, operator: "in", value };
    },

    match<TEntity>(field: NestedKeyOf<TEntity>, value: any): WhereCondition<TEntity> {
        return { field, operator: "match", value };
    },

    isNull<TEntity>(field: NestedKeyOf<TEntity>): WhereCondition<TEntity> {
        return { field, operator: "is-null", value: true };
    },

    contains<TEntity>(field: NestedKeyOf<TEntity>, value: any): WhereCondition<TEntity> {
        return { field, operator: "contains", value };
    },

    intersects<TEntity>(field: NestedKeyOf<TEntity>, value: any[]): WhereCondition<TEntity> {
        return { field, operator: "intersects", value };
    },

    between<TEntity>(field: NestedKeyOf<TEntity>, value: [any, any]): WhereCondition<TEntity> {
        return { field, operator: "between", value };
    },
};
