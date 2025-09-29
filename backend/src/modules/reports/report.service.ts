import { prisma } from "../../config/db";

export class ReportService {
  async overview() {
    const totalUsers = await prisma.user.count();
    const totalDocuments = await prisma.document.count();
    const totalCompliance = await prisma.compliance.count();
    const pendingCompliance = await prisma.compliance.count({
      where: { status: "PENDING" },
    });

    return {
      totalUsers,
      totalDocuments,
      totalCompliance,
      pendingCompliance,
    };
  }

 async documentReport() {
  return prisma.document.groupBy({
    by: ["department"],
    _count: { department: true },   // ✅ count by department
    orderBy: {
      _count: {
        department: "desc",         // ✅ valid orderBy
      },
    },
  });
}


  async complianceReport() {
    return prisma.compliance.groupBy({
      by: ["status"],
      _count: { _all: true },
    });
  }

  async userReport() {
    return prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        documents: { select: { id: true } },
      },
    });
  }
}
