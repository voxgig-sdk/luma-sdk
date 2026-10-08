import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { ContactRestore, ContactRestoreCreateData } from '../LumaTypes';
declare class ContactRestoreEntity extends LumaEntityBase<ContactRestore> {
    constructor(client: LumaSDK, entopts: any);
    make(this: ContactRestoreEntity): ContactRestoreEntity;
    create(this: any, reqdata?: ContactRestoreCreateData, ctrl?: Control): Promise<ContactRestoreEntity>;
}
export { ContactRestoreEntity };
