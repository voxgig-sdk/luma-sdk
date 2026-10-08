import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { Host, HostCreateData, HostUpdateData, HostRemoveMatch } from '../LumaTypes';
declare class HostEntity extends LumaEntityBase<Host> {
    constructor(client: LumaSDK, entopts: any);
    make(this: HostEntity): HostEntity;
    create(this: any, reqdata?: HostCreateData, ctrl?: Control): Promise<HostEntity>;
    update(this: any, reqdata?: HostUpdateData, ctrl?: Control): Promise<HostEntity>;
    remove(this: any, reqmatch?: HostRemoveMatch, ctrl?: Control): Promise<HostEntity>;
}
export { HostEntity };
