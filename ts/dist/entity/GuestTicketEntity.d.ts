import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { GuestTicket, GuestTicketUpdateData } from '../LumaTypes';
declare class GuestTicketEntity extends LumaEntityBase<GuestTicket> {
    constructor(client: LumaSDK, entopts: any);
    make(this: GuestTicketEntity): GuestTicketEntity;
    update(this: any, reqdata?: GuestTicketUpdateData, ctrl?: Control): Promise<GuestTicketEntity>;
}
export { GuestTicketEntity };
