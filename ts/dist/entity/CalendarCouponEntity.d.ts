import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { CalendarCoupon, CalendarCouponListMatch, CalendarCouponCreateData, CalendarCouponUpdateData } from '../LumaTypes';
declare class CalendarCouponEntity extends LumaEntityBase<CalendarCoupon> {
    constructor(client: LumaSDK, entopts: any);
    make(this: CalendarCouponEntity): CalendarCouponEntity;
    list(this: any, reqmatch?: CalendarCouponListMatch, ctrl?: Control): Promise<CalendarCouponEntity[]>;
    create(this: any, reqdata?: CalendarCouponCreateData, ctrl?: Control): Promise<CalendarCouponEntity>;
    update(this: any, reqdata?: CalendarCouponUpdateData, ctrl?: Control): Promise<CalendarCouponEntity>;
}
export { CalendarCouponEntity };
