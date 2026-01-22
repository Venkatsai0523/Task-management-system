import { Request, Response, NextFunction } from 'express';
import { body, param, query } from 'express-validator';
import { TaskService } from '../services/taskService';
import { validateRequest } from '../middleware/validation';

interface AuthRequest extends Request {
  user?: any;
}

export const getTasks = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('search').optional().isString(),
  query('completed').optional().isBoolean(),
  validateRequest,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { page = 1, limit = 10, search, completed } = req.query;
      const userId = req.user.id;
      const result = await TaskService.getTasks(
        userId,
        Number(page),
        Number(limit),
        search as string,
        completed ? completed === 'true' : undefined
      );
      res.json({ success: true, data: result });
    } catch (error) {
      next(error);
    }
  },
];

export const getTask = [
  param('id').isString(),
  validateRequest,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      const task = await TaskService.getTaskById(id, userId);
      res.json({ success: true, data: task });
    } catch (error) {
      next(error);
    }
  },
];

export const createTask = [
  body('title').isString().notEmpty(),
  body('description').optional().isString(),
  validateRequest,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { title, description } = req.body;
      const userId = req.user.id;
      const task = await TaskService.createTask(userId, title, description);
      res.status(201).json({ success: true, data: task });
    } catch (error) {
      next(error);
    }
  },
];

export const updateTask = [
  param('id').isString(),
  body('title').optional().isString().notEmpty(),
  body('description').optional().isString(),
  body('completed').optional().isBoolean(),
  validateRequest,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { title, description, completed } = req.body;
      const userId = req.user.id;
      const task = await TaskService.updateTask(id, userId, { title, description, completed });
      res.json({ success: true, data: task });
    } catch (error) {
      next(error);
    }
  },
];

export const deleteTask = [
  param('id').isString(),
  validateRequest,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      await TaskService.deleteTask(id, userId);
      res.json({ success: true, message: 'Task deleted successfully' });
    } catch (error) {
      next(error);
    }
  },
];

export const toggleTask = [
  param('id').isString(),
  validateRequest,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const userId = req.user.id;
      const task = await TaskService.toggleTask(id, userId);
      res.json({ success: true, data: task });
    } catch (error) {
      next(error);
    }
  },
];