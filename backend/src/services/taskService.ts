import { Task, CreateTaskDTO, UpdateTaskDTO, TaskFilterOptions, TaskStatus } from '../models/Task';
import { v4 as uuidv4 } from 'uuid';
import logger from '../utils/logger';

export class TaskService {
  private tasks: Map<string, Task> = new Map();

  constructor() {
    // Initialize with some sample data for testing
    this.initializeSampleData();
  }

  private initializeSampleData(): void {
    const sampleTasks: Task[] = [
      {
        id: '1',
        title: 'Implement user authentication',
        description: 'Add JWT-based authentication system',
        status: TaskStatus.DONE,
        priority: 'HIGH' as any,
        projectId: 'proj-1',
        assignedTo: 'user-1',
        createdBy: 'user-admin',
        tags: ['backend', 'security'],
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-02-01'),
        completedAt: new Date('2024-02-01')
      },
      {
        id: '2',
        title: 'Fix memory leak in WebSocket server',
        description: 'WebSocket connections are not being properly cleaned up, causing memory to grow over time',
        status: TaskStatus.IN_PROGRESS,
        priority: 'CRITICAL' as any,
        projectId: 'proj-1',
        assignedTo: 'user-2',
        createdBy: 'user-1',
        tags: ['bug', 'websocket', 'performance'],
        createdAt: new Date('2024-11-20'),
        updatedAt: new Date('2024-12-10'),
        dueDate: new Date('2024-12-20')
      },
      {
        id: '3',
        title: 'Add advanced date filters to task list',
        description: 'Users should be able to filter tasks by custom date ranges, not just predefined options',
        status: TaskStatus.TODO,
        priority: 'MEDIUM' as any,
        projectId: 'proj-1',
        assignedTo: 'user-3',
        createdBy: 'user-2',
        tags: ['frontend', 'feature', 'filtering'],
        createdAt: new Date('2024-12-01'),
        updatedAt: new Date('2024-12-01')
      }
    ];

    sampleTasks.forEach(task => this.tasks.set(task.id, task));
  }

  async getAllTasks(filters?: TaskFilterOptions): Promise<Task[]> {
    let tasks = Array.from(this.tasks.values());

    if (filters) {
      if (filters.status) {
        tasks = tasks.filter(t => t.status === filters.status);
      }
      if (filters.priority) {
        tasks = tasks.filter(t => t.priority === filters.priority);
      }
      if (filters.projectId) {
        tasks = tasks.filter(t => t.projectId === filters.projectId);
      }
      if (filters.assignedTo) {
        tasks = tasks.filter(t => t.assignedTo === filters.assignedTo);
      }
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        tasks = tasks.filter(t => 
          t.title.toLowerCase().includes(searchLower) ||
          t.description.toLowerCase().includes(searchLower)
        );
      }
    }

    return tasks;
  }

  async getTaskById(id: string): Promise<Task | null> {
    return this.tasks.get(id) || null;
  }

  async createTask(taskData: CreateTaskDTO, userId: string): Promise<Task> {
    const newTask: Task = {
      id: uuidv4(),
      ...taskData,
      status: TaskStatus.TODO,
      createdBy: userId,
      tags: taskData.tags || [],
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.tasks.set(newTask.id, newTask);
    logger.info(`Task created: ${newTask.id}`);
    
    return newTask;
  }

  async updateTask(id: string, updateData: UpdateTaskDTO): Promise<Task | null> {
    const task = this.tasks.get(id);
    
    if (!task) {
      return null;
    }

    const updatedTask: Task = {
      ...task,
      ...updateData,
      updatedAt: new Date(),
      completedAt: updateData.status === TaskStatus.DONE ? new Date() : task.completedAt
    };

    this.tasks.set(id, updatedTask);
    logger.info(`Task updated: ${id}`);
    
    return updatedTask;
  }

  async deleteTask(id: string): Promise<boolean> {
    const deleted = this.tasks.delete(id);
    
    if (deleted) {
      logger.info(`Task deleted: ${id}`);
    }
    
    return deleted;
  }

  async bulkUpdateTasks(taskIds: string[], updateData: UpdateTaskDTO): Promise<Task[]> {
    const updatedTasks: Task[] = [];

    for (const id of taskIds) {
      const updated = await this.updateTask(id, updateData);
      if (updated) {
        updatedTasks.push(updated);
      }
    }

    return updatedTasks;
  }

  async getTasksByProject(projectId: string): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(t => t.projectId === projectId);
  }
}
