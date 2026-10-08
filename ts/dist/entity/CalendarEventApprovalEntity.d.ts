import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { CalendarEventApproval, CalendarEventApprovalCreateData } from '../LumaTypes';
declare class CalendarEventApprovalEntity extends LumaEntityBase<CalendarEventApproval> {
    constructor(client: LumaSDK, entopts: any);
    make(this: CalendarEventApprovalEntity): CalendarEventApprovalEntity;
    create(this: any, reqdata?: CalendarEventApprovalCreateData, ctrl?: Control): Promise<CalendarEventApprovalEntity>;
}
export { CalendarEventApprovalEntity };
