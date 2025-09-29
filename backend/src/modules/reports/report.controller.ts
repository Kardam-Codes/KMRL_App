import { Request, Response } from "express";
import { ReportService } from "./report.service";

const reportService = new ReportService();

export class ReportController {
  async overview(_req: Request, res: Response) {
    try {
      const data = await reportService.overview();
      res.json({ success: true, data });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async documents(_req: Request, res: Response) {
    try {
      const data = await reportService.documentReport();
      res.json({ success: true, data });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async compliance(_req: Request, res: Response) {
    try {
      const data = await reportService.complianceReport();
      res.json({ success: true, data });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async users(_req: Request, res: Response) {
    try {
      const data = await reportService.userReport();
      res.json({ success: true, data });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  }
}
