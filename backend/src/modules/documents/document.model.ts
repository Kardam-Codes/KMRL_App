import { prisma } from "../../config/db";

export const DocumentModel = {
  create: (data: any) => prisma.document.create({ data }),
  findById: (id: string) => prisma.document.findUnique({ where: { id } }),
  findAll: () =>
    prisma.document.findMany({
      orderBy: { createdAt: "desc" },
    }),
  delete: (id: string) => prisma.document.delete({ where: { id } }),
};
