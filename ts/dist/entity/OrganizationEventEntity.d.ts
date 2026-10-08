import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { OrganizationEvent, OrganizationEventListMatch } from '../LumaTypes';
declare class OrganizationEventEntity extends LumaEntityBase<OrganizationEvent> {
    constructor(client: LumaSDK, entopts: any);
    make(this: OrganizationEventEntity): OrganizationEventEntity;
    list(this: any, reqmatch?: OrganizationEventListMatch, ctrl?: Control): Promise<OrganizationEventEntity[]>;
}
export { OrganizationEventEntity };
