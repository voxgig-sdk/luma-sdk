import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { EventBlast, EventBlastLoadMatch, EventBlastListMatch, EventBlastCreateData, EventBlastUpdateData, EventBlastRemoveMatch } from '../LumaTypes';
declare class EventBlastEntity extends LumaEntityBase<EventBlast> {
    constructor(client: LumaSDK, entopts: any);
    make(this: EventBlastEntity): EventBlastEntity;
    load(this: any, reqmatch?: EventBlastLoadMatch, ctrl?: Control): Promise<EventBlastEntity>;
    list(this: any, reqmatch?: EventBlastListMatch, ctrl?: Control): Promise<EventBlastEntity[]>;
    create(this: any, reqdata?: EventBlastCreateData, ctrl?: Control): Promise<EventBlastEntity>;
    update(this: any, reqdata?: EventBlastUpdateData, ctrl?: Control): Promise<EventBlastEntity>;
    remove(this: any, reqmatch?: EventBlastRemoveMatch, ctrl?: Control): Promise<EventBlastEntity>;
}
export { EventBlastEntity };
