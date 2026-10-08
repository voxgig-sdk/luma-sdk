import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { CalendarAdmin, CalendarAdminListMatch, CalendarAdminCreateData } from '../LumaTypes';
declare class CalendarAdminEntity extends LumaEntityBase<CalendarAdmin> {
    constructor(client: LumaSDK, entopts: any);
    make(this: CalendarAdminEntity): CalendarAdminEntity;
    list(this: any, reqmatch?: CalendarAdminListMatch, ctrl?: Control): Promise<CalendarAdminEntity[]>;
    create(this: any, reqdata?: CalendarAdminCreateData, ctrl?: Control): Promise<CalendarAdminEntity>;
}
export { CalendarAdminEntity };
