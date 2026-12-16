// src/controllers/calorieController.ts
// Calorie logging API: list, create, daily summary, delete

import { Request, Response } from 'express';
import prisma from '../lib/db.js';

const VALID_SOURCES = ['manual', 'openfoodfacts', 'image_recognition'] as const;
type CalorieSource = (typeof VALID_SOURCES)[number];

interface CalorieLogInput {
  userId?: number;
  foodName?: string;
  calories?: number;
  proteinG?: number;
  carbohydratesG?: number;
  fatG?: number;
  source?: string;
  barcode?: string;
  recordedAt?: string;
}

/** Map a Prisma CalorieLog row (snake_case) to the API shape (camelCase). */
function toApiLog(log: {
  id: number;
  userId: number;
  food_item: string;
  calories: unknown;
  protein_g: unknown;
  carbs_g: unknown;
  fat_g: unknown;
  source: string;
  barcode: string | null;
  recorded_at: Date;
}) {
  return {
    id: log.id,
    userId: log.userId,
    foodName: log.food_item,
    calories: Number(log.calories),
    proteinG: log.protein_g === null ? 0 : Number(log.protein_g),
    carbohydratesG: log.carbs_g === null ? 0 : Number(log.carbs_g),
    fatG: log.fat_g === null ? 0 : Number(log.fat_g),
    source: log.source,
    barcode: log.barcode ?? undefined,
    recordedAt: log.recorded_at.toISOString(),
  };
}

function parseUserId(value: unknown): number | null {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
}

/**
 * GET /api/calorie/logs?userId=&startDate=&endDate=
 * Returns { logs: [...] } for the requested user and date range.
 */
export async function getLogs(req: Request, res: Response): Promise<void> {
  try {
    const userId = parseUserId(req.query.userId);
    if (!userId) {
      res.status(400).json({ error: 'A valid userId query parameter is required' });
      return;
    }

    const where: {
      userId: number;
      recorded_at?: { gte?: Date; lte?: Date };
    } = { userId };

    const startDate = typeof req.query.startDate === 'string' ? req.query.startDate : undefined;
    const endDate = typeof req.query.endDate === 'string' ? req.query.endDate : undefined;

    if (startDate) {
      const start = new Date(`${startDate}T00:00:00`);
      if (!Number.isNaN(start.getTime())) {
        where.recorded_at = { ...where.recorded_at, gte: start };
      }
    }
    if (endDate) {
      const end = new Date(`${endDate}T23:59:59.999`);
      if (!Number.isNaN(end.getTime())) {
        where.recorded_at = { ...where.recorded_at, lte: end };
      }
    }

    const logs = await prisma.calorieLog.findMany({
      where,
      orderBy: { recorded_at: 'desc' },
    });

    res.status(200).json({ logs: logs.map(toApiLog) });
  } catch (error) {
    console.error('Get calorie logs error:', error);
    res.status(500).json({ error: 'Failed to fetch calorie logs' });
  }
}

/**
 * POST /api/calorie/logs
 * Body: { userId, foodName, calories, proteinG?, carbohydratesG?, fatG?, source?, barcode?, recordedAt? }
 * Returns the created log object.
 */
export async function createLog(req: Request, res: Response): Promise<void> {
  try {
    const body = (req.body ?? {}) as CalorieLogInput;

    const userId = parseUserId(body.userId);
    if (!userId) {
      res.status(400).json({ error: 'A valid userId is required' });
      return;
    }

    const foodName = typeof body.foodName === 'string' ? body.foodName.trim() : '';
    if (!foodName) {
      res.status(400).json({ error: 'foodName is required' });
      return;
    }

    const calories = Number(body.calories);
    if (!Number.isFinite(calories) || calories < 0) {
      res.status(400).json({ error: 'calories must be a non-negative number' });
      return;
    }

    const source: CalorieSource = VALID_SOURCES.includes(body.source as CalorieSource)
      ? (body.source as CalorieSource)
      : 'manual';

    const recordedAt = body.recordedAt ? new Date(body.recordedAt) : new Date();
    if (Number.isNaN(recordedAt.getTime())) {
      res.status(400).json({ error: 'Invalid recordedAt date' });
      return;
    }

    const created = await prisma.calorieLog.create({
      data: {
        userId,
        food_item: foodName,
        calories,
        protein_g: body.proteinG !== undefined ? Number(body.proteinG) : null,
        carbs_g: body.carbohydratesG !== undefined ? Number(body.carbohydratesG) : null,
        fat_g: body.fatG !== undefined ? Number(body.fatG) : null,
        source,
        barcode: typeof body.barcode === 'string' ? body.barcode : null,
        recorded_at: recordedAt,
      },
    });

    res.status(201).json(toApiLog(created));
  } catch (error) {
    console.error('Create calorie log error:', error);
    res.status(500).json({ error: 'Failed to create calorie log' });
  }
}

/**
 * GET /api/calorie/summary?userId=&date=
 * Returns daily macro totals: { totalCalories, totalProteinG, totalCarbohydratesG, totalFatG }
 */
export async function getSummary(req: Request, res: Response): Promise<void> {
  try {
    const userId = parseUserId(req.query.userId);
    if (!userId) {
      res.status(400).json({ error: 'A valid userId query parameter is required' });
      return;
    }

    const date = typeof req.query.date === 'string' ? req.query.date : undefined;
    const day = date ? new Date(`${date}T00:00:00`) : new Date();
    if (Number.isNaN(day.getTime())) {
      res.status(400).json({ error: 'Invalid date query parameter' });
      return;
    }

    const start = new Date(day);
    start.setHours(0, 0, 0, 0);
    const end = new Date(day);
    end.setHours(23, 59, 59, 999);

    const agg = await prisma.calorieLog.aggregate({
      where: {
        userId,
        recorded_at: { gte: start, lte: end },
      },
      _sum: {
        calories: true,
        protein_g: true,
        carbs_g: true,
        fat_g: true,
      },
    });

    res.status(200).json({
      date: date ?? start.toISOString().split('T')[0],
      totalCalories: agg._sum.calories !== null ? Number(agg._sum.calories) : 0,
      totalProteinG: agg._sum.protein_g !== null ? Number(agg._sum.protein_g) : 0,
      totalCarbohydratesG: agg._sum.carbs_g !== null ? Number(agg._sum.carbs_g) : 0,
      totalFatG: agg._sum.fat_g !== null ? Number(agg._sum.fat_g) : 0,
    });
  } catch (error) {
    console.error('Calorie summary error:', error);
    res.status(500).json({ error: 'Failed to fetch calorie summary' });
  }
}

/**
 * DELETE /api/calorie/logs/:id
 */
export async function deleteLog(req: Request, res: Response): Promise<void> {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid log id' });
      return;
    }

    const result = await prisma.calorieLog.deleteMany({ where: { id } });

    if (result.count === 0) {
      res.status(404).json({ error: 'Calorie log not found' });
      return;
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Delete calorie log error:', error);
    res.status(500).json({ error: 'Failed to delete calorie log' });
  }
}