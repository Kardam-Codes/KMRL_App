import { Router } from "express";
import { NotificationController } from "./notification.controller";
import { authenticate } from "../../middleware/auth";

const router = Router();
const controller = new NotificationController();

// Create a notification (for testing, later automated)
router.post("/", authenticate, (req, res) => controller.create(req, res));

// List current user's notifications
router.get("/", authenticate, (req, res) => controller.list(req, res));

// Mark notification as read
router.put("/:id/read", authenticate, (req, res) => controller.markAsRead(req, res));

export default router;
