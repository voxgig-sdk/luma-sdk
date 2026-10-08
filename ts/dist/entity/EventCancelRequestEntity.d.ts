import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { EventCancelRequest, EventCancelRequestCreateData } from '../LumaTypes';
declare class EventCancelRequestEntity extends LumaEntityBase<EventCancelRequest> {
    constructor(client: LumaSDK, entopts: any);
    make(this: EventCancelRequestEntity): EventCancelRequestEntity;
    create(this: any, reqdata?: EventCancelRequestCreateData, ctrl?: Control): Promise<EventCancelRequestEntity>;
}
export { EventCancelRequestEntity };
