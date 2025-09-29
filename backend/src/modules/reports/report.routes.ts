import { Router } from "express";
import { ReportController } from "./report.controller";
import { authenticate } from "../../middleware/auth";

const router = Router();
const controller = new ReportController();

// All routes require authentication
router.get("/overview", authenticate, (req, res) => controller.overview(req, res));
router.get("/documents", authenticate, (req, res) => controller.documents(req, res));
router.get("/compliance", authenticate, (req, res) => controller.compliance(req, res));
router.get("/users", authenticate, (req, res) => controller.users(req, res));

export default router;
