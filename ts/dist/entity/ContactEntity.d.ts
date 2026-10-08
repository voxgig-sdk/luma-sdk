import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { Contact, ContactListMatch, ContactCreateData, ContactRemoveMatch } from '../LumaTypes';
declare class ContactEntity extends LumaEntityBase<Contact> {
    constructor(client: LumaSDK, entopts: any);
    make(this: ContactEntity): ContactEntity;
    list(this: any, reqmatch?: ContactListMatch, ctrl?: Control): Promise<ContactEntity[]>;
    create(this: any, reqdata?: ContactCreateData, ctrl?: Control): Promise<ContactEntity>;
    remove(this: any, reqmatch?: ContactRemoveMatch, ctrl?: Control): Promise<ContactEntity>;
}
export { ContactEntity };
