import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { CoverImage, CoverImageListMatch } from '../LumaTypes';
declare class CoverImageEntity extends LumaEntityBase<CoverImage> {
    constructor(client: LumaSDK, entopts: any);
    make(this: CoverImageEntity): CoverImageEntity;
    list(this: any, reqmatch?: CoverImageListMatch, ctrl?: Control): Promise<CoverImageEntity[]>;
}
export { CoverImageEntity };
