import { Response } from "express";
import { AuthenticatedRequest } from "../types/auth";

import {
  getOrganization,
  getOrganizationMembers,
  addOrganizationMember,
  updateMemberRole,
  removeOrganizationMember,
} from "../services/organization.service";

export const getCurrentOrganization = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const organization =
      await getOrganization(req.user!.organizationId);

    return res.json({
      success: true,
      data: organization,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Organization not found",
    });
  }
};

export const getMembers = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const members = await getOrganizationMembers(
      req.user!.organizationId
    );

    return res.json({
      success: true,
      data: members,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch organization members",
    });
  }
};

export const addMember = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const { email, role } = req.body;

    if (!email || !role) {
      return res.status(400).json({
        success: false,
        message: "email and role are required",
      });
    }

    const allowedRoles = [
      "ADMIN",
      "ENGINEER",
      "VIEWER",
    ];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid member role",
      });
    }

    const member = await addOrganizationMember(
      req.user!.organizationId,
      email,
      role
    );

    return res.status(201).json({
      success: true,
      message: "Member added successfully",
      data: member,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to add member",
    });
  }
};

export const updateRole = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const userId = Array.isArray(req.params.userId)
      ? req.params.userId[0]
      : req.params.userId;

    const { role } = req.body;

    const allowedRoles = [
      "ADMIN",
      "ENGINEER",
      "VIEWER",
    ];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid member role",
      });
    }

    const member = await updateMemberRole(
      req.user!.organizationId,
      userId,
      role
    );

    return res.json({
      success: true,
      message: "Member role updated successfully",
      data: member,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update member role",
    });
  }
};

export const removeMember = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const userId = Array.isArray(req.params.userId)
      ? req.params.userId[0]
      : req.params.userId;

    const result = await removeOrganizationMember(
      req.user!.organizationId,
      userId
    );

    return res.json({
      success: true,
      message: "Member removed successfully",
      data: result,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to remove member",
    });
  }
};