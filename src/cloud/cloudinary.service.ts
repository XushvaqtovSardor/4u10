import { Inject, Injectable } from "@nestjs/common";
import cloudinary from "./cloudinary.config";

import 
@Injectable()
export class CloudinaryService{
    async uploadImage(file:Express.Multer.File){
        const res=await cloudinary.uploader.upload(file.path,{
            folder:"crm_uploads"
        })
        return res
    }
}