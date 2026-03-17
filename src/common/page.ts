export class Page<TEntity> implements Iterable<TEntity> {
    public readonly pageSize: number;
    public readonly pageToken: string | null;
    public readonly prevPageToken: string | null;
    public readonly nextPageToken: string | null;
    public readonly items: TEntity[];

    constructor(props: Page.Props<TEntity>) {
        this.pageSize = props.pageSize ?? 50;
        this.pageToken = props.pageToken ?? null;
        this.prevPageToken = props.prevPageToken ?? null;
        this.nextPageToken = props.nextPageToken ?? null;
        this.items = props.items ?? [];
    }

    public get hasPrevPage(): boolean {
        return this.nextPageToken !== null;
    }

    public get hasNextPage(): boolean {
        return this.nextPageToken !== null;
    }

    public get isLastPage(): boolean {
        return this.nextPageToken === null;
    }

    public get isEmpty(): boolean {
        return this.items.length === 0;
    }

    public [Symbol.iterator](): Iterator<TEntity> {
        return this.items[Symbol.iterator]();
    }

    public copyWith(props: Partial<Page.Props<TEntity>>): Page<TEntity> {
        return new Page({
            pageSize: props.pageSize ?? this.pageSize,
            pageToken: props.pageToken ?? this.pageToken,
            nextPageToken: props.nextPageToken ?? this.nextPageToken,
            items: props.items ?? this.items,
        });
    }
}

export namespace Page {
    export interface Props<T> {
        pageSize?: number;
        pageToken?: string | null;
        prevPageToken?: string | null;
        nextPageToken?: string | null;
        items?: T[];
    }
}
