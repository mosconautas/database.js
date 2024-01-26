import { JestMock } from "@mosconautas/test";
import { IMapperDomainConverter, IMapperJsonConverter } from "../src";

export class MapperConverterJsonMock<T> extends JestMock implements IMapperJsonConverter<T> {
	public get toJSON() {
		return this.that;
	}
}

export class MapperConverterEntityMock<T> extends JestMock implements IMapperDomainConverter<T> {
	public get toDomain() {
		return this.that;
	}
}
