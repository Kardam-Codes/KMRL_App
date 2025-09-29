import { Client } from "minio";
import { config } from "./env";

export const minioClient = new Client({
  endPoint: "localhost",         // MinIO server host
  port: 9000,                    // MinIO API port
  useSSL: false,                 // disable since it's local
  accessKey: config.s3AccessKey, // from .env (minioadmin)
  secretKey: config.s3SecretKey, // from .env (minioadmin)
});
