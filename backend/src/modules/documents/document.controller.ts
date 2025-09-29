import { Request, Response } from "express";
import { DocumentService } from "./document.service";
import { AuthRequest } from "../../middleware/auth";

const docService = new DocumentService();

export class DocumentController {
  async upload(req: AuthRequest, res: Response) {
    try {
      if (!req.user?.id) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const meta = req.body;
      const result = await docService.upload(
        req.file as Express.Multer.File,
        req.user.id,
        meta
      );

      res.status(201).json({ success: true, data: result });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async list(_req: Request, res: Response) {
    try {
      const docs = await docService.list();
      res.json({ success: true, data: docs });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async get(req: Request, res: Response) {
    try {
      const doc = await docService.get(req.params.id);
      res.json({ success: true, data: doc });
    } catch (err: any) {
      res.status(404).json({ success: false, message: err.message });
    }
  }

  async delete(req: AuthRequest, res: Response) {
    try {
      if (req.user?.role !== "ADMIN") {
        return res.status(403).json({ message: "Forbidden" });
      }

      const deleted = await docService.delete(req.params.id);
      res.json({ success: true, data: deleted });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async download(req: Request, res: Response) {
    try {
      const { key } = req.params;
      const url = await docService.getFile(key);
      res.json({ success: true, url });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }
}
