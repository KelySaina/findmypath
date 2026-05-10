import { Client } from "minio";
import env from "./env.js";

export const minioClient = new Client({
  endPoint: env.MINIO_ENDPOINT,
  port: env.MINIO_PORT,
  useSSL: env.MINIO_USE_SSL,
  accessKey: env.MINIO_ROOT_USER,
  secretKey: env.MINIO_ROOT_PASSWORD,
});

export async function getPresignedUploadUrl(bucket: string, objectName: string, expiry = 3600): Promise<string> {
  return minioClient.presignedPutObject(bucket, objectName, expiry);
}

export async function getPresignedDownloadUrl(bucket: string, objectName: string, expiry = 3600): Promise<string> {
  return minioClient.presignedGetObject(bucket, objectName, expiry);
}

export async function deleteObject(bucket: string, objectName: string): Promise<void> {
  await minioClient.removeObject(bucket, objectName);
}
