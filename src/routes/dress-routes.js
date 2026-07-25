import { Router } from 'express'; import { createDress, listDresses, pauseDressSuggestion, removeDress, updateDress } from '../controllers/dress-controller.js';
export const dressRouter = Router(); dressRouter.route('/').get(listDresses).post(createDress); dressRouter.patch('/:id/suggestion-pause', pauseDressSuggestion); dressRouter.route('/:id').put(updateDress).delete(removeDress);
