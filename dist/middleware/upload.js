// src/middleware/upload.ts
// Multer middleware for file uploads
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import { dirname, join, extname } from 'path';
import { fileURLToPath } from 'url';
import { mkdirSync } from 'fs';
// ESM-safe __dirname
const currentDir = dirname(fileURLToPath(import.meta.url));
const uploadDir = join(currentDir, '../uploads');
// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        try {
            mkdirSync(uploadDir, { recursive: true });
            cb(null, uploadDir);
        }
        catch (error) {
            cb(error, uploadDir);
        }
    },
    filename: (req, file, cb) => {
        // Keep the original extension, prefix with a UUID to avoid collisions
        const uniqueFilename = `${uuidv4()}${extname(file.originalname) || ''}`;
        cb(null, uniqueFilename);
    },
});
// File filter - only images allowed
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    }
    else {
        cb(new Error('Only image files are allowed'));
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
//# sourceMappingURL=upload.js.map