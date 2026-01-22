import { prisma } from '../index';

export class TaskService {
  static async getTasks(userId: string, page: number = 1, limit: number = 10, search?: string, completed?: boolean) {
    const skip = (page - 1) * limit;
    const where: any = { userId };

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (completed !== undefined) {
      where.completed = completed;
    }

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.task.count({ where }),
    ]);

    return {
      tasks,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  static async getTaskById(id: string, userId: string) {
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) {
      throw new Error('Task not found');
    }

    return task;
  }

  static async createTask(userId: string, title: string, description?: string) {
    return prisma.task.create({
      data: { userId, title, description },
    });
  }

  static async updateTask(id: string, userId: string, data: { title?: string; description?: string; completed?: boolean }) {
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) {
      throw new Error('Task not found');
    }

    return prisma.task.update({
      where: { id },
      data,
    });
  }

  static async deleteTask(id: string, userId: string) {
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) {
      throw new Error('Task not found');
    }

    await prisma.task.delete({ where: { id } });
  }

  static async toggleTask(id: string, userId: string) {
    const task = await prisma.task.findFirst({
      where: { id, userId },
    });

    if (!task) {
      throw new Error('Task not found');
    }

    return prisma.task.update({
      where: { id },
      data: { completed: !task.completed },
    });
  }
}