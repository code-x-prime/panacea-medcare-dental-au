import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export const LINK_DAYS = 7;

/**
 * Stores an enquiry document in Cloudflare R2 under an unguessable key and returns a time-limited
 * download link for the admin email. Returns null when R2 is not configured.
 * TODO(client): the bucket has public access on. Move health documents to a private bucket.
 */
export async function uploadToR2(key: string, body: Buffer, contentType: string): Promise<string | null> {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET_NAME) return null;
  const s3 = new S3Client({
    region: "auto",
    endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: R2_ACCESS_KEY_ID, secretAccessKey: R2_SECRET_ACCESS_KEY },
  });
  await s3.send(new PutObjectCommand({ Bucket: R2_BUCKET_NAME, Key: key, Body: body, ContentType: contentType, ContentDisposition: "attachment" }));
  return getSignedUrl(s3, new GetObjectCommand({ Bucket: R2_BUCKET_NAME, Key: key }), { expiresIn: LINK_DAYS * 86400 });
}
