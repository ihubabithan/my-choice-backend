import { createUploadUrl } from '../services/r2.js';
export async function createUpload(req, res) { res.json(await createUploadUrl(req.user.sub, req.body.contentType)); }
