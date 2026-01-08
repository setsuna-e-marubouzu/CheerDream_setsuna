import { v2 as cloudinary } from 'cloudinary';

// Initialize Cloudinary
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/**
 * Generate a watermarked image URL for non-purchased users
 * Uses Cloudinary Transformation API to add dynamic watermark
 */
export function getWatermarkedImageUrl(publicId: string): string {
  const baseUrl = `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`;
  
  // Transformation: add watermark overlay
  const transformations = [
    'w_800',
    'h_600',
    'c_fill',
    'q_auto',
    'l_text:Arial_40_bold:PREVIEW,g_center,o_40', // Semi-transparent text watermark
  ].join('/');

  return `${baseUrl}/${transformations}/${publicId}`;
}

/**
 * Generate a signed URL for purchased users with expiration
 * Valid for a specified duration (default: 24 hours)
 */
export function generateSignedUrl(
  publicId: string,
  expirationHours: number = 24
): string {
  const timestamp = Math.floor(Date.now() / 1000) + expirationHours * 3600;
  
  const signature = cloudinary.utils.api_sign_request(
    {
      public_id: publicId,
      type: 'authenticated',
      expires_at: timestamp,
    },
    process.env.CLOUDINARY_API_SECRET!
  );

  const baseUrl = `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`;
  const transformations = ['w_1200', 'h_900', 'c_fill', 'q_auto'].join('/');
  
  return `${baseUrl}/s_${signature}/${transformations}/${publicId}`;
}

/**
 * Verify if a signed URL is still valid
 */
export function isSignedUrlValid(expiresAt: number): boolean {
  return Math.floor(Date.now() / 1000) < expiresAt;
}
