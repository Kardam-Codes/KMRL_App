import { Request, Response } from "express";
import { ComplianceService } from "./compliance.service";
import { AuthRequest } from "../../middleware/auth"; // Adjust the path as needed

const complianceService = new ComplianceService();

export class ComplianceController {
  
  async create(req: AuthRequest, res: Response) {
  try {
    if (!req.user?.id) return res.status(401).json({ message: "Unauthorized" });

    const { documentId, deadline } = req.body;
    const result = await complianceService.create(documentId, req.user.id, deadline);
    res.status(201).json({ success: true, data: result });
  } catch (err: any) {
    res.status(400).json({ success: false, message: err.message });
  }
}

  async list(_req: Request, res: Response) {
    try {
      const result = await complianceService.list();
      res.json({ success: true, data: result });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async updateStatus(req: Request, res: Response) {
    try {
      const { status } = req.body;
      const result = await complianceService.updateStatus(req.params.id, status);
      res.json({ success: true, data: result });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async history(req: Request, res: Response) {
    try {
      const { documentId } = req.params;
      const result = await complianceService.getHistory(documentId);
      res.json({ success: true, data: result });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

}
