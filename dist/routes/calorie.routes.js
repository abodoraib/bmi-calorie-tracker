// src/routes/calorie.routes.ts
// Calorie logging API routes
import { Router } from 'express';
import { getLogs, createLog, getSummary, deleteLog, } from '../controllers/calorieController.js';
const router = Router();
router.get('/logs', getLogs);
router.post('/logs', createLog);
router.get('/summary', getSummary);
router.delete('/logs/:id', deleteLog);
export default router;
//# sourceMappingURL=calorie.routes.js.map