import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { EventTagAssignment, EventTagAssignmentCreateData, EventTagAssignmentRemoveMatch } from '../LumaTypes';
declare class EventTagAssignmentEntity extends LumaEntityBase<EventTagAssignment> {
    constructor(client: LumaSDK, entopts: any);
    make(this: EventTagAssignmentEntity): EventTagAssignmentEntity;
    create(this: any, reqdata?: EventTagAssignmentCreateData, ctrl?: Control): Promise<EventTagAssignmentEntity>;
    remove(this: any, reqmatch?: EventTagAssignmentRemoveMatch, ctrl?: Control): Promise<EventTagAssignmentEntity>;
}
export { EventTagAssignmentEntity };
