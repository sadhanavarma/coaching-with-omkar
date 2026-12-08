/**
 * Cloudinary Media Service for OMKAR FITNESS
 * Handles secure direct unsigned uploads for BOTH Images & Videos.
 * Uses environment variables only — never hardcode Cloudinary API secrets.
 */

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '';
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || '';

export const isCloudinaryConfigured = Boolean(
  CLOUD_NAME &&
    UPLOAD_PRESET &&
    !CLOUD_NAME.includes('your_cloudinary') &&
    !UPLOAD_PRESET.includes('your_unsigned')
);

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime', 'video/ogg'];

export const validateImageFile = (file, maxSizeMB = 10) => {
  if (!file) return { valid: false, message: 'No image file selected.' };
  if (!IMAGE_TYPES.includes(file.type)) {
    return {
      valid: false,
      message: 'Unsupported image format. Please choose JPG, PNG, WEBP, or AVIF.',
    };
  }
  if (file.size > maxSizeMB * 1024 * 1024) {
    return {
      valid: false,
      message: `Image exceeds ${maxSizeMB}MB limit. Please compress or resize the image.`,
    };
  }
  return { valid: true, message: null };
};

export const validateVideoFile = (file, maxSizeMB = 100) => {
  if (!file) return { valid: false, message: 'No video file selected.' };
  if (!VIDEO_TYPES.includes(file.type)) {
    return {
      valid: false,
      message: 'Unsupported video format. Please upload MP4, WEBM, or MOV.',
    };
  }
  if (file.size > maxSizeMB * 1024 * 1024) {
    return {
      valid: false,
      message: `Video exceeds ${maxSizeMB}MB limit. Please upload a smaller clip.`,
    };
  }
  return { valid: true, message: null };
};

/**
 * Extract local video duration in seconds before uploading
 */
export const getLocalVideoDuration = (file) =>
  new Promise((resolve) => {
    try {
      const video = document.createElement('video');
      video.preload = 'metadata';
      const objectUrl = URL.createObjectURL(file);
      video.onloadedmetadata = () => {
        URL.revokeObjectURL(objectUrl);
        resolve(Number.isFinite(video.duration) ? Math.round(video.duration) : null);
      };
      video.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve(null);
      };
      video.src = objectUrl;
    } catch {
      resolve(null);
    }
  });

/**
 * Internal XHR uploader with real-time upload progress percentage
 */
const uploadWithProgress = (endpoint, formData, onProgress) =>
  new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint);

    if (onProgress && xhr.upload) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress(percent);
        }
      };
    }

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(data);
        } else {
          reject(new Error(data?.error?.message || 'Cloudinary upload failed.'));
        }
      } catch {
        reject(new Error('Unexpected response received from Cloudinary.'));
      }
    };

    xhr.onerror = () => {
      reject(new Error('Network error while uploading to Cloudinary.'));
    };

    xhr.send(formData);
  });

/**
 * Upload an image file to Cloudinary
 */
export const uploadImageToCloudinary = async (
  file,
  folder = 'omkar-fitness/images',
  onProgress
) => {
  const validation = validateImageFile(file);
  if (!validation.valid) throw new Error(validation.message);

  if (!isCloudinaryConfigured) {
    throw new Error(
      'Cloudinary is not configured yet. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in your .env file.'
    );
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  if (folder) formData.append('folder', folder);

  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;
  const data = await uploadWithProgress(endpoint, formData, onProgress);

  return {
    url: data.secure_url,
    publicId: data.public_id,
    width: data.width,
    height: data.height,
    format: data.format,
    resourceType: 'image',
  };
};

/**
 * Upload a video file to Cloudinary (supports Gallery Videos & Hero Background Video)
 */
export const uploadVideoToCloudinary = async (
  file,
  folder = 'omkar-fitness/videos',
  onProgress
) => {
  const validation = validateVideoFile(file);
  if (!validation.valid) throw new Error(validation.message);

  if (!isCloudinaryConfigured) {
    throw new Error(
      'Cloudinary is not configured yet. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in your .env file.'
    );
  }

  const localDuration = await getLocalVideoDuration(file);

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  if (folder) formData.append('folder', folder);

  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`;
  const data = await uploadWithProgress(endpoint, formData, onProgress);

  // Derive poster thumbnail URL automatically from Cloudinary video
  const thumbnailUrl = data.secure_url
    ? data.secure_url.replace(/\.[^/.]+$/, '.jpg')
    : '';

  return {
    url: data.secure_url,
    thumbnailUrl,
    publicId: data.public_id,
    duration: data.duration ? Math.round(data.duration) : localDuration,
    width: data.width,
    height: data.height,
    format: data.format,
    resourceType: 'video',
  };
};

/**
 * Generate an optimized Cloudinary image URL when using publicId
 */
export const getOptimizedImageUrl = (urlOrId, options = {}) => {
  if (!urlOrId) return '';
  if (urlOrId.startsWith('http') || urlOrId.startsWith('/') || urlOrId.startsWith('blob:')) {
    return urlOrId;
  }
  if (!CLOUD_NAME) return urlOrId;

  const { width = 'auto', height, crop = 'fill', quality = 'auto', format = 'auto' } = options;
  let transforms = `f_${format},q_${quality}`;
  if (width && width !== 'auto') transforms += `,w_${width}`;
  if (height) transforms += `,h_${height}`;
  if (crop) transforms += `,c_${crop}`;

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms}/${urlOrId}`;
};
