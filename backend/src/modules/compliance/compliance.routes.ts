import { Router } from "express";
import { ComplianceController } from "./compliance.controller";
import { authenticate } from "../../middleware/auth";

const router = Router();
const controller = new ComplianceController();

// Create new compliance item
router.post("/", authenticate, (req, res) => controller.create(req, res));

// List all compliance items
router.get("/", (req, res) => controller.list(req, res));

// Update compliance status
router.put("/:id/status", authenticate, (req, res) => controller.updateStatus(req, res));

// Get compliance history for a document
router.get("/history/:documentId", (req, res) => controller.history(req, res));

export default router;
