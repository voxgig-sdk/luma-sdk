import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { Member, MemberCreateData, MemberUpdateData } from '../LumaTypes';
declare class MemberEntity extends LumaEntityBase<Member> {
    constructor(client: LumaSDK, entopts: any);
    make(this: MemberEntity): MemberEntity;
    create(this: any, reqdata?: MemberCreateData, ctrl?: Control): Promise<MemberEntity>;
    update(this: any, reqdata?: MemberUpdateData, ctrl?: Control): Promise<MemberEntity>;
}
export { MemberEntity };
