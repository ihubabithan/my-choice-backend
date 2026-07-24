import { Router } from 'express'; import { listPlans, removePlan, savePlan, today } from '../controllers/planner-controller.js';
export const plannerRouter = Router(); plannerRouter.get('/today', today); plannerRouter.route('/').get(listPlans).post(savePlan); plannerRouter.delete('/:id', removePlan);
