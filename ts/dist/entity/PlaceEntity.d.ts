import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { Place, PlaceListMatch } from '../LumaTypes';
declare class PlaceEntity extends LumaEntityBase<Place> {
    constructor(client: LumaSDK, entopts: any);
    make(this: PlaceEntity): PlaceEntity;
    list(this: any, reqmatch?: PlaceListMatch, ctrl?: Control): Promise<PlaceEntity[]>;
}
export { PlaceEntity };
