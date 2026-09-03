import { Router } from "express";

import {
  getAllEnvironments,
  getEnvironment,
  createNewEnvironment,
  updateExistingEnvironment,
  removeEnvironment,
} from "../controllers/environment.controller";

import { authenticate } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/rbac.middleware";

const router = Router();

router.use(authenticate);

// Everyone authenticated can view environments
router.get("/", getAllEnvironments);

router.get("/:id", getEnvironment);

// OWNER and ADMIN can manage environments
router.post(
  "/",
  requireRole("OWNER", "ADMIN"),
  createNewEnvironment
);

router.patch(
  "/:id",
  requireRole("OWNER", "ADMIN"),
  updateExistingEnvironment
);

router.delete(
  "/:id",
  requireRole("OWNER", "ADMIN"),
  removeEnvironment
);

export default router;