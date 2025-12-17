import { Request, Response, NextFunction } from 'express';
import { ValidationError } from './errorHandler';

export const validateTask = (req: Request, res: Response, next: NextFunction): void => {
  const { title, description, priority, projectId } = req.body;

  if (!title || title.trim().length === 0) {
    throw new ValidationError('Task title is required');
  }

  if (!description || description.trim().length === 0) {
    throw new ValidationError('Task description is required');
  }

  if (!priority || !['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'].includes(priority)) {
    throw new ValidationError('Valid priority is required (LOW, MEDIUM, HIGH, CRITICAL)');
  }

  if (!projectId || projectId.trim().length === 0) {
    throw new ValidationError('Project ID is required');
  }

  next();
};

export const validateProject = (req: Request, res: Response, next: NextFunction): void => {
  const { name, description } = req.body;

  if (!name || name.trim().length === 0) {
    throw new ValidationError('Project name is required');
  }

  if (!description || description.trim().length === 0) {
    throw new ValidationError('Project description is required');
  }

  next();
};
// fix for issue #3
// Fix for emoji validation
