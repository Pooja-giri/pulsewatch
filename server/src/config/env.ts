import dotenv from "dotenv";

dotenv.config({ path: [".env.local", ".env"] });

const requiredEnv = (name: string): string => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is not defined in .env`);
  }

  return value;
};

export const env = {
  PORT: Number(process.env.PORT || 5000),

  DATABASE_URL: requiredEnv("DATABASE_URL"),

  JWT_SECRET: requiredEnv("JWT_SECRET"),

  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",

  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173",

  NODE_ENV: process.env.NODE_ENV || "development",
};