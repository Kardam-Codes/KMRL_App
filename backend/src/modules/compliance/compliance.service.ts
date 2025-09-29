import { prisma } from "../../config/db";

export class ComplianceService {
  async create(documentId: string, userId: string, deadline: string) {
    return prisma.compliance.create({
      data: {
        documentId,
        userId, // ✅ include userId
        deadline: new Date(deadline),
        status: "PENDING",
      },
    });
  }

  async list() {
    return prisma.compliance.findMany({
      include: { document: true, user: true }, // show user too
      orderBy: { deadline: "asc" },
    });
  }

  async updateStatus(id: string, status: "PENDING" | "COMPLETED") {
    return prisma.compliance.update({
      where: { id },
      data: { status },
    });
  }

  async getHistory(documentId: string) {
    return prisma.compliance.findMany({
      where: { documentId },
      orderBy: { updatedAt: "desc" },
      include: { user: true },
    });
  }
}
