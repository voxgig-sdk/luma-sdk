import { LumaEntityBase } from '../LumaEntityBase';
import type { LumaSDK } from '../LumaSDK';
import type { Control } from '../types';
import type { ImageUpload, ImageUploadCreateData } from '../LumaTypes';
declare class ImageUploadEntity extends LumaEntityBase<ImageUpload> {
    constructor(client: LumaSDK, entopts: any);
    make(this: ImageUploadEntity): ImageUploadEntity;
    create(this: any, reqdata?: ImageUploadCreateData, ctrl?: Control): Promise<ImageUploadEntity>;
}
export { ImageUploadEntity };
