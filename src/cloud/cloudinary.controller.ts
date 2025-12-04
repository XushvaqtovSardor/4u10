import { Controller } from "@nestjs/common";
import { CloudinaryService } from "./cloudinary.service";

@Controller('file-upload')
export class FileUploadController{
    constructor(private readonly cloudinaryService:CloudinaryService){
        
    }
}
