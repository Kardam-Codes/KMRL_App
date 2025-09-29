import { Router } from "express";
import { UserController } from "./user.controller";
import { authenticate } from "../../middleware/auth";

const router = Router();
const controller = new UserController();

router.get("/me", authenticate, (req, res) => controller.getProfile(req, res));
router.get("/", authenticate, (req, res) => controller.listUsers(req, res));

export default router;
