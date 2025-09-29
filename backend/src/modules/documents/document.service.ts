import { DocumentModel } from "./document.model";
import * as Minio from "minio";
import { v4 as uuidv4 } from "uuid";

export const minioClient = new Minio.Client({
  endPoint: process.env.S3_ENDPOINT || "localhost",
  port: Number(process.env.S3_PORT) || 9000,
  useSSL: process.env.S3_USE_SSL === "true",
  accessKey: process.env.S3_ACCESS_KEY || "minioadmin",
  secretKey: process.env.S3_SECRET_KEY || "minioadmin",
});

export class DocumentService {
  async upload(file: Express.Multer.File, userId: string, meta: any) {
    if (!file) throw new Error("No file uploaded");

    const fileKey = `${uuidv4()}-${file.originalname}`;

    await minioClient.putObject(
      process.env.S3_BUCKET as string,
      fileKey,
      file.buffer,
      file.size,
      { "Content-Type": file.mimetype }
    );

    return DocumentModel.create({
      title: meta.title || file.originalname,
      fileUrl: fileKey,
      department: meta.department || "General",
      language: meta.language || "en",
      tags: meta.tags || [],
      uploadedBy: userId,
    });
  }

  async list() {
    return DocumentModel.findAll();
  }

  async get(id: string) {
    const doc = await DocumentModel.findById(id);
    if (!doc) throw new Error("Document not found");
    return doc;
  }

  async delete(id: string) {
    const doc = await DocumentModel.findById(id);
    if (!doc) throw new Error("Document not found");

    await minioClient.removeObject(process.env.S3_BUCKET as string, doc.fileUrl);
    return DocumentModel.delete(id);
  }

  async getFile(fileKey: string) {
    return await minioClient.presignedGetObject(
      process.env.S3_BUCKET as string,
      fileKey,
      60 * 60 // 1 hour expiry
    );
  }
}
