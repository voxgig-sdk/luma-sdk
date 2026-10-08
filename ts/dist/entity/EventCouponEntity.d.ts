import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { EventCoupon, EventCouponListMatch, EventCouponCreateData, EventCouponUpdateData } from '../LumaTypes';
declare class EventCouponEntity extends LumaEntityBase<EventCoupon> {
    constructor(client: LumaSDK, entopts: any);
    make(this: EventCouponEntity): EventCouponEntity;
    list(this: any, reqmatch?: EventCouponListMatch, ctrl?: Control): Promise<EventCouponEntity[]>;
    create(this: any, reqdata?: EventCouponCreateData, ctrl?: Control): Promise<EventCouponEntity>;
    update(this: any, reqdata?: EventCouponUpdateData, ctrl?: Control): Promise<EventCouponEntity>;
}
export { EventCouponEntity };
