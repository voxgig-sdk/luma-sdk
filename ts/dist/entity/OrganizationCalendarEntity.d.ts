import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { OrganizationCalendar, OrganizationCalendarListMatch, OrganizationCalendarCreateData } from '../LumaTypes';
declare class OrganizationCalendarEntity extends LumaEntityBase<OrganizationCalendar> {
    constructor(client: LumaSDK, entopts: any);
    make(this: OrganizationCalendarEntity): OrganizationCalendarEntity;
    list(this: any, reqmatch?: OrganizationCalendarListMatch, ctrl?: Control): Promise<OrganizationCalendarEntity[]>;
    create(this: any, reqdata?: OrganizationCalendarCreateData, ctrl?: Control): Promise<OrganizationCalendarEntity>;
}
export { OrganizationCalendarEntity };
