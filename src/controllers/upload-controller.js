import { createUploadUrl } from '../services/s3.js';
export async function createUpload(req, res) { res.json(await createUploadUrl(req.user.sub, req.body.contentType)); }
