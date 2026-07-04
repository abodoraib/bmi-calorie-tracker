// src/validations/nutritionValidation.ts
// Input validation for nutrition endpoints

import { Request, Response, NextFunction } from 'express';

export interface ImageAnalysisRequest extends Request {
  file?: Express.Multer.File;
  body?: {
    image?: string;
  };
}

/**
 * Validate base64 image format
 */
export function validateBase64Image(image: string): { valid: boolean; error?: string } {
  if (!image || typeof image !== 'string') {
    return { valid: false, error: 'Image data is required' };
  }

  // Remove data URL prefix if present
  let base64Data = image;
  if (image.startsWith('data:image/')) {
    const parts = image.split(',');
    if (parts.length < 2) {
      return { valid: false, error: 'Invalid image data format' };
    }
    base64Data = parts[1];
  }

  // Check if it's valid base64
  try {
    // Try to decode
    const decoded = Buffer.from(base64Data, 'base64');
    
    // Check minimum size (at least a few bytes)
    if (decoded.length < 10) {
      return { valid: false, error: 'Image data is too small' };
    }
    
    // Check for valid base64 characters
    const base64Regex = /^[A-Za-z0-9+/]*={0,2}$/;
    if (!base64Regex.test(base64Data)) {
      return { valid: false, error: 'Invalid base64 characters' };
    }
    
    return { valid: true };
  } catch (error) {
    return { valid: false, error: 'Failed to decode image data' };
  }
}

/**
 * Validate multipart file upload
 */
export function validateFileUpload(file?: Express.Multer.File): { valid: boolean; error?: string } {
  if (!file) {
    return { valid: false, error: 'No file uploaded' };
  }

  // Check file type
  if (!file.mimetype.startsWith('image/')) {
    return { valid: false, error: 'Only image files are allowed' };
  }

  // Check file size (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    return { valid: false, error: 'Image size exceeds 5MB limit' };
  }

  return { valid: true };
}

/**
 * Validation middleware
 */
export function validateImageAnalysisInput(
  req: ImageAnalysisRequest,
  res: Response,
  next: NextFunction
): void {
  const file = req.file;
  const body = req.body;

  // Check multipart file upload
  if (file) {
    const fileValidation = validateFileUpload(file);
    if (!fileValidation.valid) {
      res.status(400).json({ error: fileValidation.error });
      return;
    }
    next();
    return;
  }

  // Check base64 in body
  if (body && body.image) {
    const base64Validation = validateBase64Image(body.image);
    if (!base64Validation.valid) {
      res.status(400).json({ error: base64Validation.error });
      return;
    }
    next();
    return;
  }

  // No image provided
  res.status(400).json({ 
    error: 'No image provided. Use multipart/form-data with "image" field or base64 in request body' 
  });
}
