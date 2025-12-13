import { Injectable, BadRequestException } from '@nestjs/common';
import { supabase } from '../config/supabase.config';

@Injectable()
export class StorageService {
  private readonly bucketName = 'alumni-web-storage';
  private readonly maxFileSize = 5 * 1024 * 1024; // 5MB

  async uploadPostImage(file: Express.Multer.File): Promise<string> {
    try {
      // Validate file
      if (!file) {
        throw new BadRequestException('No file provided');
      }

      if (file.size > this.maxFileSize) {
        throw new BadRequestException('File size exceeds 5MB limit');
      }

      if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
        throw new BadRequestException(
          'Invalid file type. Only jpg, jpeg, png, gif allowed',
        );
      }

      // Create unique filename
      const timestamp = Date.now();
      const filename = `${timestamp}-${file.originalname}`;
      const filepath = `posts/${filename}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from(this.bucketName)
        .upload(filepath, file.buffer, {
          contentType: file.mimetype,
          upsert: false,
        });

      if (error) {
        throw new BadRequestException(`Upload failed: ${error.message}`);
      }

      // Get public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from(this.bucketName).getPublicUrl(filepath);

      return publicUrl;
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException(`File upload error: ${error.message}`);
    }
  }

  async deletePostImage(imageUrl: string): Promise<void> {
    try {
      if (!imageUrl) return;

      // Extract filepath from URL
      // URL format: https://xxxxx.supabase.co/storage/v1/object/public/alumni-web-storage/posts/filename
      const urlParts = imageUrl.split(`${this.bucketName}/`);
      if (urlParts.length < 2) return;

      const filepath = urlParts[1];

      // Delete from Supabase Storage
      const { error } = await supabase.storage
        .from(this.bucketName)
        .remove([filepath]);

      if (error) {
        console.error(`Failed to delete image: ${error.message}`);
      }
    } catch (error) {
      console.error(`Error deleting image: ${error.message}`);
    }
  }
}
