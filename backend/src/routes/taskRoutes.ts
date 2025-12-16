import { Router } from 'express';
import taskController from '../controllers/taskController';
import { authenticate } from '../middleware/auth';
import { validateTask } from '../middleware/validation';

const router = Router();

// All routes require authentication
router.use(authenticate);

// GET /api/tasks - Get all tasks with optional filters
router.get('/', taskController.getAllTasks.bind(taskController));

// GET /api/tasks/:id - Get specific task by ID
router.get('/:id', taskController.getTaskById.bind(taskController));

// POST /api/tasks - Create new task
router.post('/', validateTask, taskController.createTask.bind(taskController));

// PUT /api/tasks/:id - Update task
router.put('/:id', taskController.updateTask.bind(taskController));

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', taskController.deleteTask.bind(taskController));

// POST /api/tasks/bulk-update - Bulk update multiple tasks
router.post('/bulk-update', taskController.bulkUpdateTasks.bind(taskController));

export default router;
