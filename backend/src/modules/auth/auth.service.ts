import { prisma } from "../../config/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../../config/env";
import { RegisterDTO, LoginDTO, AuthResponse } from "./auth.types";

export class AuthService {
  async register(data: RegisterDTO): Promise<AuthResponse> {
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existing) throw new Error("Email already registered");

    const hashed = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashed,
      },
    });

    return this.generateTokens(user.id, user.email);
  }

  async login(data: LoginDTO): Promise<AuthResponse> {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (!user) throw new Error("Invalid credentials");

    const valid = await bcrypt.compare(data.password, user.password);
    if (!valid) throw new Error("Invalid credentials");

    return this.generateTokens(user.id, user.email);
  }

  private generateTokens(userId: string, email: string): AuthResponse {
    const token = jwt.sign({ id: userId, email }, config.jwtSecret, {
      expiresIn: "1h",
    });
    const refreshToken = jwt.sign({ id: userId, email }, config.jwtSecret, {
      expiresIn: "7d",
    });
    return { token, refreshToken };
  }
}
