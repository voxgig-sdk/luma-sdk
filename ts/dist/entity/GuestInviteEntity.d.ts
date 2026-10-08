import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { GuestInvite, GuestInviteCreateData } from '../LumaTypes';
declare class GuestInviteEntity extends LumaEntityBase<GuestInvite> {
    constructor(client: LumaSDK, entopts: any);
    make(this: GuestInviteEntity): GuestInviteEntity;
    create(this: any, reqdata?: GuestInviteCreateData, ctrl?: Control): Promise<GuestInviteEntity>;
}
export { GuestInviteEntity };
