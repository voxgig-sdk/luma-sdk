import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { Guest, GuestLoadMatch, GuestListMatch, GuestCreateData, GuestUpdateData } from '../LumaTypes';
declare class GuestEntity extends LumaEntityBase<Guest> {
    constructor(client: LumaSDK, entopts: any);
    make(this: GuestEntity): GuestEntity;
    load(this: any, reqmatch?: GuestLoadMatch, ctrl?: Control): Promise<GuestEntity>;
    list(this: any, reqmatch?: GuestListMatch, ctrl?: Control): Promise<GuestEntity[]>;
    create(this: any, reqdata?: GuestCreateData, ctrl?: Control): Promise<GuestEntity>;
    update(this: any, reqdata?: GuestUpdateData, ctrl?: Control): Promise<GuestEntity>;
}
export { GuestEntity };
