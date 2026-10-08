import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { Calendar, CalendarLoadMatch, CalendarUpdateData } from '../LumaTypes';
declare class CalendarEntity extends LumaEntityBase<Calendar> {
    constructor(client: LumaSDK, entopts: any);
    make(this: CalendarEntity): CalendarEntity;
    load(this: any, reqmatch?: CalendarLoadMatch, ctrl?: Control): Promise<CalendarEntity>;
    update(this: any, reqdata?: CalendarUpdateData, ctrl?: Control): Promise<CalendarEntity>;
}
export { CalendarEntity };
