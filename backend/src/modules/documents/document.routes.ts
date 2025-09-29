import { Router } from "express";
import multer from "multer";
import { DocumentController } from "./document.controller";
import { authenticate } from "../../middleware/auth";

const router = Router();
const controller = new DocumentController();

// Multer memory storage
const upload = multer({ storage: multer.memoryStorage() });

router.get("/", (req, res) => controller.list(req, res));
router.get("/:id", (req, res) => controller.get(req, res));
router.post("/upload", authenticate, upload.single("file"), (req, res) =>
  controller.upload(req, res)
);
router.delete("/:id", authenticate, (req, res) => controller.delete(req, res));
router.get("/download/:key", authenticate, (req, res) =>
  controller.download(req, res)
);

export default router;
