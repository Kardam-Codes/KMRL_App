import { Response } from "express";
import { UserService } from "./user.service";
import { AuthRequest } from "../../middleware/auth";

const userService = new UserService();

export class UserController {
  async getProfile(req: AuthRequest, res: Response) {
    try {
      if (!req.user?.id) return res.status(401).json({ message: "Unauthorized" });

      const profile = await userService.getProfile(req.user.id);
      res.json({ success: true, data: profile });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async listUsers(req: AuthRequest, res: Response) {
    try {
      if (req.user?.role !== "ADMIN")
        return res.status(403).json({ message: "Forbidden" });

      const users = await userService.listUsers();
      res.json({ success: true, data: users });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }
}
