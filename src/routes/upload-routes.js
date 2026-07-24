import { Router } from 'express'; import { createUpload } from '../controllers/upload-controller.js';
export const uploadRouter = Router(); uploadRouter.post('/', createUpload);
