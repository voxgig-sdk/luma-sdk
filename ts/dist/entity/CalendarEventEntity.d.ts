import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { CalendarEvent, CalendarEventLoadMatch, CalendarEventListMatch, CalendarEventCreateData } from '../LumaTypes';
declare class CalendarEventEntity extends LumaEntityBase<CalendarEvent> {
    constructor(client: LumaSDK, entopts: any);
    make(this: CalendarEventEntity): CalendarEventEntity;
    load(this: any, reqmatch?: CalendarEventLoadMatch, ctrl?: Control): Promise<CalendarEventEntity>;
    list(this: any, reqmatch?: CalendarEventListMatch, ctrl?: Control): Promise<CalendarEventEntity[]>;
    create(this: any, reqdata?: CalendarEventCreateData, ctrl?: Control): Promise<CalendarEventEntity>;
}
export { CalendarEventEntity };
