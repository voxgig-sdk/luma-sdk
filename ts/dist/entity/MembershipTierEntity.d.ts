import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { MembershipTier, MembershipTierListMatch } from '../LumaTypes';
declare class MembershipTierEntity extends LumaEntityBase<MembershipTier> {
    constructor(client: LumaSDK, entopts: any);
    make(this: MembershipTierEntity): MembershipTierEntity;
    list(this: any, reqmatch?: MembershipTierListMatch, ctrl?: Control): Promise<MembershipTierEntity[]>;
}
export { MembershipTierEntity };
