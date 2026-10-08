import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { TicketType, TicketTypeLoadMatch, TicketTypeListMatch, TicketTypeCreateData, TicketTypeUpdateData, TicketTypeRemoveMatch } from '../LumaTypes';
declare class TicketTypeEntity extends LumaEntityBase<TicketType> {
    constructor(client: LumaSDK, entopts: any);
    make(this: TicketTypeEntity): TicketTypeEntity;
    load(this: any, reqmatch?: TicketTypeLoadMatch, ctrl?: Control): Promise<TicketTypeEntity>;
    list(this: any, reqmatch?: TicketTypeListMatch, ctrl?: Control): Promise<TicketTypeEntity[]>;
    create(this: any, reqdata?: TicketTypeCreateData, ctrl?: Control): Promise<TicketTypeEntity>;
    update(this: any, reqdata?: TicketTypeUpdateData, ctrl?: Control): Promise<TicketTypeEntity>;
    remove(this: any, reqmatch?: TicketTypeRemoveMatch, ctrl?: Control): Promise<TicketTypeEntity>;
}
export { TicketTypeEntity };
