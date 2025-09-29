import { Response } from "express";
import { NotificationService } from "./notification.service";
import { AuthRequest } from "../../middleware/auth";

const notificationService = new NotificationService();

export class NotificationController {
  async create(req: AuthRequest, res: Response) {
    try {
      if (!req.user?.id) return res.status(401).json({ message: "Unauthorized" });

      const { message } = req.body;
      const notification = await notificationService.create(req.user.id, message);
      res.status(201).json({ success: true, data: notification });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async list(req: AuthRequest, res: Response) {
    try {
      if (!req.user?.id) return res.status(401).json({ message: "Unauthorized" });

      const notifications = await notificationService.list(req.user.id);
      res.json({ success: true, data: notifications });
    } catch (err: any) {
      res.status(500).json({ success: false, message: err.message });
    }
  }

  async markAsRead(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const updated = await notificationService.markAsRead(id);
      res.json({ success: true, data: updated });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }
}
