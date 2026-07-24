import { Router } from 'express'; import { createDress, listDresses, removeDress, updateDress } from '../controllers/dress-controller.js';
export const dressRouter = Router(); dressRouter.route('/').get(listDresses).post(createDress); dressRouter.route('/:id').put(updateDress).delete(removeDress);
