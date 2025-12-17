import { Request, Response, NextFunction } from 'express';
import { TaskService } from '../services/taskService';
import { CreateTaskDTO, UpdateTaskDTO, TaskFilterOptions } from '../models/Task';
import logger from '../utils/logger';

const taskService = new TaskService();

// taskcontroller fix for Feat #2: Implement date range filters for tasks
export class TaskController {
  async getAllTasks(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const filters: TaskFilterOptions = {
        status: req.query.status as any,
        priority: req.query.priority as any,
        projectId: req.query.projectId as string,
        assignedTo: req.query.assignedTo as string,
        search: req.query.search as string
      };

      const tasks = await taskService.getAllTasks(filters);
      res.status(200).json({
        success: true,
        data: tasks,
        count: tasks.length
      });
    } catch (error) {
      logger.error('Error in getAllTasks:', error);
      next(error);
    }
  }

  async getTaskById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const task = await taskService.getTaskById(id);
      
      if (!task) {
        res.status(404).json({
          success: false,
          message: 'Task not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: task
      });
    } catch (error) {
      logger.error('Error in getTaskById:', error);
      next(error);
    }
  }

  async createTask(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const taskData: CreateTaskDTO = req.body;
      const userId = (req as any).user.id;
      
      const newTask = await taskService.createTask(taskData, userId);
      
      res.status(201).json({
        success: true,
        data: newTask,
        message: 'Task created successfully'
      });
    } catch (error) {
      logger.error('Error in createTask:', error);
      next(error);
    }
  }

  async updateTask(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const updateData: UpdateTaskDTO = req.body;
      
      const updatedTask = await taskService.updateTask(id, updateData);
      
      if (!updatedTask) {
        res.status(404).json({
          success: false,
          message: 'Task not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: updatedTask,
        message: 'Task updated successfully'
      });
    } catch (error) {
      logger.error('Error in updateTask:', error);
      next(error);
    }
  }

  async deleteTask(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const deleted = await taskService.deleteTask(id);
      
      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Task not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Task deleted successfully'
      });
    } catch (error) {
      logger.error('Error in deleteTask:', error);
      next(error);
    }
  }

  async bulkUpdateTasks(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { taskIds, updateData } = req.body;
      const updatedTasks = await taskService.bulkUpdateTasks(taskIds, updateData);
      
      res.status(200).json({
        success: true,
        data: updatedTasks,
        message: `${updatedTasks.length} tasks updated successfully`
      });
    } catch (error) {
      logger.error('Error in bulkUpdateTasks:', error);
      next(error);
    }
  }
}

export default new TaskController();
