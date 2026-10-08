import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { ContactTagAssignment, ContactTagAssignmentCreateData, ContactTagAssignmentRemoveMatch } from '../LumaTypes';
declare class ContactTagAssignmentEntity extends LumaEntityBase<ContactTagAssignment> {
    constructor(client: LumaSDK, entopts: any);
    make(this: ContactTagAssignmentEntity): ContactTagAssignmentEntity;
    create(this: any, reqdata?: ContactTagAssignmentCreateData, ctrl?: Control): Promise<ContactTagAssignmentEntity>;
    remove(this: any, reqmatch?: ContactTagAssignmentRemoveMatch, ctrl?: Control): Promise<ContactTagAssignmentEntity>;
}
export { ContactTagAssignmentEntity };
