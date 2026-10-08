import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { ContactBlock, ContactBlockCreateData } from '../LumaTypes';
declare class ContactBlockEntity extends LumaEntityBase<ContactBlock> {
    constructor(client: LumaSDK, entopts: any);
    make(this: ContactBlockEntity): ContactBlockEntity;
    create(this: any, reqdata?: ContactBlockCreateData, ctrl?: Control): Promise<ContactBlockEntity>;
}
export { ContactBlockEntity };
