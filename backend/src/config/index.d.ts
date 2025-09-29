// Global types used across backend
export interface JwtPayload {
  id: string;
  email: string;
  role?: string;
}
