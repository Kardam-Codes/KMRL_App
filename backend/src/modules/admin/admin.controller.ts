import { Request, Response } from "express";
import { AdminService } from "./admin.service";
import { AuthRequest } from "../../middleware/auth";

const adminService = new AdminService();

export class AdminController {
  async listUsers(req: AuthRequest, res: Response) {
    if (req.user?.role !== "ADMIN")
      return res.status(403).json({ message: "Forbidden" });

    try {
      const users = await adminService.listUsers();
      res.json({ success: true, data: users });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async changeUserRole(req: AuthRequest, res: Response) {
    if (req.user?.role !== "ADMIN")
      return res.status(403).json({ message: "Forbidden" });

    try {
      const { role } = req.body;
      const updated = await adminService.changeUserRole(req.params.id, role);
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async getAuditLogs(req: AuthRequest, res: Response) {
    if (req.user?.role !== "ADMIN")
      return res.status(403).json({ message: "Forbidden" });

    try {
      const logs = await adminService.getAuditLogs();
      res.json({ success: true, data: logs });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async getSettings(req: AuthRequest, res: Response) {
    if (req.user?.role !== "ADMIN")
      return res.status(403).json({ message: "Forbidden" });

    try {
      const settings = await adminService.getSettings();
      res.json({ success: true, data: settings });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async updateSettings(req: AuthRequest, res: Response) {
    if (req.user?.role !== "ADMIN")
      return res.status(403).json({ message: "Forbidden" });

    try {
      const updated = await adminService.updateSettings(req.body);
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }
}
