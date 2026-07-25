import 'dotenv/config';

function parseGoogleClientId() {
  if (process.env.GOOGLE_CLIENT_ID) return process.env.GOOGLE_CLIENT_ID;
  if (!process.env.GOOGLE_OAUTH_JSON) return undefined;

  try {
    const credentials = JSON.parse(process.env.GOOGLE_OAUTH_JSON);
    return credentials.web?.client_id ?? credentials.installed?.client_id;
  } catch {
    throw new Error('GOOGLE_OAUTH_JSON must be valid JSON.');
  }
}

const googleClientId = parseGoogleClientId();
const googleClientIds = [
  googleClientId,
  process.env.GOOGLE_ANDROID_CLIENT_ID,
  process.env.GOOGLE_WEB_CLIENT_ID,
].filter(Boolean);
const required = ['MONGODB_URI', 'JWT_SECRET', 'AWS_ACCESS_KEY_ID', 'AWS_SECRET_ACCESS_KEY', 'S3_BUCKET', 'S3_REGION'];
export function assertEnv() {
  const missing = required.filter((key) => !process.env[key]);
  if (!googleClientId) missing.push('GOOGLE_CLIENT_ID or GOOGLE_OAUTH_JSON');
  if (missing.length) throw new Error(`Missing environment variables: ${missing.join(', ')}`);
}
export const env = {
  port: Number(process.env.PORT ?? 4000), mongoUri: process.env.MONGODB_URI, jwtSecret: process.env.JWT_SECRET,
  googleClientId,
  googleClientIds,
  s3: {
    region: process.env.S3_REGION,
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    bucket: process.env.S3_BUCKET,
    publicUrl: process.env.S3_PUBLIC_URL,
  },
};
