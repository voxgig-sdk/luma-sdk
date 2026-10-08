import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { ContactTag, ContactTagListMatch, ContactTagCreateData, ContactTagUpdateData, ContactTagRemoveMatch } from '../LumaTypes';
declare class ContactTagEntity extends LumaEntityBase<ContactTag> {
    constructor(client: LumaSDK, entopts: any);
    make(this: ContactTagEntity): ContactTagEntity;
    list(this: any, reqmatch?: ContactTagListMatch, ctrl?: Control): Promise<ContactTagEntity[]>;
    create(this: any, reqdata?: ContactTagCreateData, ctrl?: Control): Promise<ContactTagEntity>;
    update(this: any, reqdata?: ContactTagUpdateData, ctrl?: Control): Promise<ContactTagEntity>;
    remove(this: any, reqmatch?: ContactTagRemoveMatch, ctrl?: Control): Promise<ContactTagEntity>;
}
export { ContactTagEntity };
