// src/types/express.d.ts

import { JwtPayload } from "./index";

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload; // so req.user is recognized everywhere
    }
  }
}
