import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { OrganizationAdmin, OrganizationAdminListMatch } from '../LumaTypes';
declare class OrganizationAdminEntity extends LumaEntityBase<OrganizationAdmin> {
    constructor(client: LumaSDK, entopts: any);
    make(this: OrganizationAdminEntity): OrganizationAdminEntity;
    list(this: any, reqmatch?: OrganizationAdminListMatch, ctrl?: Control): Promise<OrganizationAdminEntity[]>;
}
export { OrganizationAdminEntity };
