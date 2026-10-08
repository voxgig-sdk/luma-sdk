import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { EntityLookup, EntityLookupLoadMatch } from '../LumaTypes';
declare class EntityLookupEntity extends LumaEntityBase<EntityLookup> {
    constructor(client: LumaSDK, entopts: any);
    make(this: EntityLookupEntity): EntityLookupEntity;
    load(this: any, reqmatch?: EntityLookupLoadMatch, ctrl?: Control): Promise<EntityLookupEntity>;
}
export { EntityLookupEntity };
