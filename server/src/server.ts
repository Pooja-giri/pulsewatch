import "dotenv/config";
import express from "express";
import cors from "cors";

import { env } from "./config/env";
import authRoutes from "./routes/auth.routes";
import organizationRoutes from "./routes/organization.routes";
import environmentRoutes from "./routes/environment.routes";

const app = express();

const allowedOrigins = [
  env.CLIENT_URL,
  "http://localhost:5173",
  "http://localhost:3000",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:3000",
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "PulseWatch API is running",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRoutes);

app.use("/api/organization", organizationRoutes);

app.use("/api/environments", environmentRoutes);

app.listen(env.PORT, () => {
  console.log(
    `PulseWatch API running on http://localhost:${env.PORT}`
  );
});