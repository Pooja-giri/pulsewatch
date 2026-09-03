import { Router } from "express";

import {
  getCurrentOrganization,
  getMembers,
  addMember,
  updateRole,
  removeMember,
} from "../controllers/organization.controller";

import { authenticate } from "../middleware/auth.middleware";
import { requireRole } from "../middleware/rbac.middleware";

const router = Router();

router.use(authenticate);

router.get("/", getCurrentOrganization);

router.get("/members", getMembers);

router.post(
  "/members",
  requireRole("OWNER", "ADMIN"),
  addMember
);

router.patch(
  "/members/:userId/role",
  requireRole("OWNER", "ADMIN"),
  updateRole
);

router.delete(
  "/members/:userId",
  requireRole("OWNER", "ADMIN"),
  removeMember
);

export default router;