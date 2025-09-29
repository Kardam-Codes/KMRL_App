import * as dotenv from "dotenv";

dotenv.config();

export const config = {
  port: process.env.PORT || "5000",
  dbUrl: process.env.DATABASE_URL || "postgresql://user:password@localhost:5432/kmrl",
  jwtSecret: process.env.JWT_SECRET || "supersecretkey",
  s3Bucket: process.env.S3_BUCKET || "kmrl-docs",
  s3Region: process.env.S3_REGION || "ap-south-1",
  s3AccessKey: process.env.S3_ACCESS_KEY || "",
  s3SecretKey: process.env.S3_SECRET_KEY || "",
};
