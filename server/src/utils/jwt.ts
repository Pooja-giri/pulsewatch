import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../config/env";

export interface JwtPayload {
  userId: string;
  organizationId: string;
  role: string;
}

export const generateAccessToken = (
  payload: JwtPayload
): string => {
  const options: SignOptions = {
    expiresIn: (env.JWT_EXPIRES_IN as unknown as number) || "7d",
  };

  return jwt.sign(payload, env.JWT_SECRET, options);
};

export const verifyAccessToken = (
  token: string
): JwtPayload => {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
};