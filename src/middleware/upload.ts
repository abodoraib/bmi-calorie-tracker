// src/middleware/upload.ts
// Multer middleware for file uploads

import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import { join } from 'path';

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = join(__dirname, '../uploads');
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueFilename = `${uuidv4()}${file.originalname}`;
    cb(null, uniqueFilename);
  },
});

// File filter - only images allowed
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

// Upload middleware
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB max
  },
});

// In-memory storage alternative (for development)
export const inMemoryStorage = multer.memoryStorage();

export const uploadInMemory = multer({
  storage: inMemoryStorage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});
