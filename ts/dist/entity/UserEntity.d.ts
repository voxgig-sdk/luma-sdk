import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { User, UserLoadMatch } from '../LumaTypes';
declare class UserEntity extends LumaEntityBase<User> {
    constructor(client: LumaSDK, entopts: any);
    make(this: UserEntity): UserEntity;
    load(this: any, reqmatch?: UserLoadMatch, ctrl?: Control): Promise<UserEntity>;
}
export { UserEntity };
