import { Request, Response } from 'express';
/**
 * GET /api/calorie/logs?userId=&startDate=&endDate=
 * Returns { logs: [...] } for the requested user and date range.
 */
export declare function getLogs(req: Request, res: Response): Promise<void>;
/**
 * POST /api/calorie/logs
 * Body: { userId, foodName, calories, proteinG?, carbohydratesG?, fatG?, source?, barcode?, recordedAt? }
 * Returns the created log object.
 */
export declare function createLog(req: Request, res: Response): Promise<void>;
/**
 * GET /api/calorie/summary?userId=&date=
 * Returns daily macro totals: { totalCalories, totalProteinG, totalCarbohydratesG, totalFatG }
 */
export declare function getSummary(req: Request, res: Response): Promise<void>;
/**
 * DELETE /api/calorie/logs/:id
 */
export declare function deleteLog(req: Request, res: Response): Promise<void>;
//# sourceMappingURL=calorieController.d.ts.map