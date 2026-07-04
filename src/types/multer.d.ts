/* src/types/multer.d.ts */
/* Multer types */

declare namespace Express {
  namespace Multer {
    interface File {
      fieldname: string;
      originalname: string;
      encoding: string;
      mimetype: string;
      buffer: Buffer;
      size: number;
      destination?: string;
      filename?: string;
      path?: string;
    }
  }
}
