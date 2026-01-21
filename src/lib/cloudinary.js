// Cloudinary configuration and utilities for next-cloudinary
// See: https://next.cloudinary.dev/

/**
 * Cloudinary cloud name from environment variables
 * Used by CldImage and CldUploadWidget components
 */
export const cloudinaryCloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

/**
 * Default image transformation presets
 * Use these with CldImage component for consistent styling
 */
export const imagePresets = {
  thumbnail: {
    width: 150,
    height: 150,
    crop: 'fill',
    gravity: 'auto',
  },
  menuItem: {
    width: 400,
    height: 300,
    crop: 'fill',
    gravity: 'auto',
    quality: 'auto',
  },
  hero: {
    width: 1920,
    height: 800,
    crop: 'fill',
    gravity: 'auto',
    quality: 'auto',
    format: 'auto',
  },
  gallery: {
    width: 600,
    height: 400,
    crop: 'fill',
    gravity: 'auto',
    quality: 'auto',
  },
};

/**
 * Upload preset for the CldUploadWidget
 * You need to create this in your Cloudinary dashboard
 */
export const uploadPreset = 'skcify';

/**
 * Helper to generate a Cloudinary URL manually if needed
 * @param {string} publicId - The public ID of the image
 * @param {object} options - Transformation options
 * @returns {string} - The full Cloudinary URL
 */
export function getCloudinaryUrl(publicId, options = {}) {
  const cloudName = cloudinaryCloudName;
  if (!cloudName) {
    console.warn('Cloudinary cloud name not configured');
    return '';
  }

  const { width, height, crop = 'fill', quality = 'auto', format = 'auto' } = options;
  
  let transformations = [];
  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);
  if (crop) transformations.push(`c_${crop}`);
  if (quality) transformations.push(`q_${quality}`);
  if (format) transformations.push(`f_${format}`);
  
  const transformString = transformations.length > 0 ? transformations.join(',') + '/' : '';
  
  return `https://res.cloudinary.com/${cloudName}/image/upload/${transformString}${publicId}`;
}
