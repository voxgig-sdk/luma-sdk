import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { EventTag, EventTagListMatch, EventTagCreateData, EventTagUpdateData, EventTagRemoveMatch } from '../LumaTypes';
declare class EventTagEntity extends LumaEntityBase<EventTag> {
    constructor(client: LumaSDK, entopts: any);
    make(this: EventTagEntity): EventTagEntity;
    list(this: any, reqmatch?: EventTagListMatch, ctrl?: Control): Promise<EventTagEntity[]>;
    create(this: any, reqdata?: EventTagCreateData, ctrl?: Control): Promise<EventTagEntity>;
    update(this: any, reqdata?: EventTagUpdateData, ctrl?: Control): Promise<EventTagEntity>;
    remove(this: any, reqmatch?: EventTagRemoveMatch, ctrl?: Control): Promise<EventTagEntity>;
}
export { EventTagEntity };
