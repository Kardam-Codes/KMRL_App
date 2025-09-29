
import express, { Application } from "express";
import cors from "cors";
import morgan from "morgan";

import authRoutes from "./modules/auth/auth.routes";
import userRoutes from "./modules/users/user.routes";
import documentRoutes from "./modules/documents/document.routes";
import complianceRoutes from "./modules/compliance/compliance.routes";
import reportRoutes from "./modules/reports/report.routes";
import adminRoutes from "./modules/admin/admin.routes";
import notificationRoutes from "./modules/notifications/notification.routes";
import * as dotenv from "dotenv";
dotenv.config();

import { errorHandler } from "./middleware/errorHandler";

dotenv.config();

const app: Application = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/documents", documentRoutes);
app.use("/api/compliance", complianceRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/notifications", notificationRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "KMRL backend running 🚆" });
});

// Error handler
app.use(errorHandler);

export default app;

// Removed duplicate default export and unused router code
