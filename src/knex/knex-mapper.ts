import { MapperBase } from "@mosconautas/data";

export abstract class KnexMapper<Entity extends object, Schema extends object> extends MapperBase<Entity, Schema> {}
