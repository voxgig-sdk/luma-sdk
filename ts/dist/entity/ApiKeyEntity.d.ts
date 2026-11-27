import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { ApiKey, ApiKeyLoadMatch } from '../LumaTypes';
declare class ApiKeyEntity extends LumaEntityBase<ApiKey> {
    constructor(client: LumaSDK, entopts: any);
    make(this: ApiKeyEntity): ApiKeyEntity;
    load(this: any, reqmatch?: ApiKeyLoadMatch, ctrl?: Control): Promise<ApiKeyEntity>;
}
export { ApiKeyEntity };
