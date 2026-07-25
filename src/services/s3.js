import { DeleteObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { env } from '../config/env.js';

const client = new S3Client({
  region: env.s3.region,
  credentials: {
    accessKeyId: env.s3.accessKeyId,
    secretAccessKey: env.s3.secretAccessKey,
  },
});

function publicImageUrl(key) {
  if (env.s3.publicUrl) return `${env.s3.publicUrl.replace(/\/$/, '')}/${key}`;
  return `https://${env.s3.bucket}.s3.${env.s3.region}.amazonaws.com/${key}`;
}

export async function createUploadUrl(userId, contentType) {
  if (!contentType?.startsWith('image/')) {
    throw Object.assign(new Error('Only image uploads are allowed.'), { status: 400 });
  }

  const extension = contentType.split('/')[1].replace('jpeg', 'jpg');
  const key = `document/profile-pictures/users/${userId}/${crypto.randomUUID()}.${extension}`;
  const uploadUrl = await getSignedUrl(
    client,
    new PutObjectCommand({
      Bucket: env.s3.bucket,
      Key: key,
      ContentType: contentType,
      CacheControl: 'public, max-age=31536000, immutable',
    }),
    { expiresIn: 300 },
  );

  return { key, uploadUrl, imageUrl: publicImageUrl(key) };
}

export async function deleteImage(imageUrl) {
  const publicUrl = env.s3.publicUrl?.replace(/\/$/, '');
  const bucketUrl = `https://${env.s3.bucket}.s3.${env.s3.region}.amazonaws.com`;
  const baseUrl = publicUrl && imageUrl?.startsWith(publicUrl) ? publicUrl : bucketUrl;

  if (!imageUrl?.startsWith(baseUrl)) return;

  const key = imageUrl.slice(baseUrl.length + 1);
  await client.send(new DeleteObjectCommand({ Bucket: env.s3.bucket, Key: key }));
}
