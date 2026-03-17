export interface IDatabase<TDrive = unknown, TSettings = unknown>
    extends IDatabaseGetter<TDrive>, IDatabaseConfiguration<TSettings> {}

export interface IDatabaseGetter<TDrive> {
    get driver(): TDrive;
}

export interface IDatabaseConfiguration<TSettings = any> {
    config(settings: TSettings): Promise<void>;
}
