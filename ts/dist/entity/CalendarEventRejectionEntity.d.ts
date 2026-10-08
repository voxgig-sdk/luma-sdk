import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { CalendarEventRejection, CalendarEventRejectionCreateData } from '../LumaTypes';
declare class CalendarEventRejectionEntity extends LumaEntityBase<CalendarEventRejection> {
    constructor(client: LumaSDK, entopts: any);
    make(this: CalendarEventRejectionEntity): CalendarEventRejectionEntity;
    create(this: any, reqdata?: CalendarEventRejectionCreateData, ctrl?: Control): Promise<CalendarEventRejectionEntity>;
}
export { CalendarEventRejectionEntity };
