import { Controller, Post, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { S3Service } from './s3.service';

@Controller('s3')
export class S3Controller {
  constructor(private readonly s3Service: S3Service) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(@UploadedFile() file: any) { // Adjust type based on your multer config
    if (!file) {
      throw new Error('No file provided');
    }
    const result = await this.s3Service.uploadFile(file.buffer, file.originalname);
    return { success: true, result };
  }
}
