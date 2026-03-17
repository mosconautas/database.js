export interface IDatabase<TDriver = unknown, TSettings = unknown>
    extends IDatabaseGetter<TDriver>, IDatabaseConfiguration<TSettings> {}

export interface IDatabaseGetter<TDriver> {
    get driver(): TDriver;
}

export interface IDatabaseConfiguration<TSettings = any> {
    config(settings: TSettings): Promise<void>;
}
