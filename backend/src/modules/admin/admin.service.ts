import { prisma } from "../../config/db";

export class AdminService {
  async listUsers() {
    return prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async changeUserRole(userId: string, role: "USER" | "ADMIN") {
    return prisma.user.update({
      where: { id: userId },
      data: { role },
    });
  }

  async getAuditLogs() {
    // Here you’d usually have an `AuditLog` table.
    // For now, return last 20 compliance updates as a "log".
    return prisma.compliance.findMany({
      take: 20,
      orderBy: { updatedAt: "desc" },
      include: { document: true },
    });
  }

  async getSettings() {
    // Placeholder for system settings
    return {
      systemName: "KMRL Document Overload Solution",
      version: "1.0.0",
    };
  }

  async updateSettings(settings: any) {
    // In real system, you'd save settings to DB
    return { ...settings, updatedAt: new Date() };
  }
}
