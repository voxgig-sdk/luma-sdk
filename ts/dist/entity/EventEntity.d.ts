import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { Event, EventLoadMatch, EventCreateData, EventUpdateData, EventRemoveMatch } from '../LumaTypes';
declare class EventEntity extends LumaEntityBase<Event> {
    constructor(client: LumaSDK, entopts: any);
    make(this: EventEntity): EventEntity;
    load(this: any, reqmatch?: EventLoadMatch, ctrl?: Control): Promise<EventEntity>;
    create(this: any, reqdata?: EventCreateData, ctrl?: Control): Promise<EventEntity>;
    update(this: any, reqdata?: EventUpdateData, ctrl?: Control): Promise<EventEntity>;
    remove(this: any, reqmatch?: EventRemoveMatch, ctrl?: Control): Promise<EventEntity>;
}
export { EventEntity };
