import 'dotenv/config';
const required = ['MONGODB_URI', 'JWT_SECRET', 'GOOGLE_CLIENT_ID'];
export function assertEnv() { const missing = required.filter((key) => !process.env[key]); if (missing.length) throw new Error(`Missing environment variables: ${missing.join(', ')}`); }
export const env = {
  port: Number(process.env.PORT ?? 4000), mongoUri: process.env.MONGODB_URI, jwtSecret: process.env.JWT_SECRET,
  googleClientId: process.env.GOOGLE_CLIENT_ID, r2: { accountId: process.env.R2_ACCOUNT_ID, accessKeyId: process.env.R2_ACCESS_KEY_ID, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY, bucket: process.env.R2_BUCKET, publicUrl: process.env.R2_PUBLIC_URL },
};
