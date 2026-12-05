import multer from 'multer';

export const singleImage = multer({ storage: multer.memoryStorage(), limits: { fileSize: 6 * 1024 * 1024, files: 1 } }).single('file');
