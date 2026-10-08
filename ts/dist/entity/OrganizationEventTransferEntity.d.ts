import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { OrganizationEventTransfer, OrganizationEventTransferCreateData } from '../LumaTypes';
declare class OrganizationEventTransferEntity extends LumaEntityBase<OrganizationEventTransfer> {
    constructor(client: LumaSDK, entopts: any);
    make(this: OrganizationEventTransferEntity): OrganizationEventTransferEntity;
    create(this: any, reqdata?: OrganizationEventTransferCreateData, ctrl?: Control): Promise<OrganizationEventTransferEntity>;
}
export { OrganizationEventTransferEntity };
