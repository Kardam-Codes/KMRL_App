import { Router } from "express";
import { AdminController } from "./admin.controller";
import { authenticate } from "../../middleware/auth";

const router = Router();
const controller = new AdminController();

router.get("/users", authenticate, (req, res) => controller.listUsers(req, res));
router.put("/users/:id/role", authenticate, (req, res) =>
  controller.changeUserRole(req, res)
);
router.get("/audit", authenticate, (req, res) => controller.getAuditLogs(req, res));
router.get("/settings", authenticate, (req, res) => controller.getSettings(req, res));
router.put("/settings", authenticate, (req, res) => controller.updateSettings(req, res));

export default router;
