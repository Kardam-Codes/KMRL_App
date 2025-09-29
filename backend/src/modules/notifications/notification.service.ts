import { prisma } from "../../config/db";

export class NotificationService {
  async create(userId: string, message: string) {
    return prisma.notification.create({
      data: { userId, message },
    });
  }

  async list(userId: string) {
    return prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  }

  async markAsRead(id: string) {
    return prisma.notification.update({
      where: { id },
      data: { read: true },
    });
  }
}
