import { Response } from "express";

import {
  AuthenticatedRequest,
} from "../types/auth";

import {
  getEnvironments,
  getEnvironmentById,
  createEnvironment,
  updateEnvironment,
  deleteEnvironment,
} from "../services/environment.service";

export const getAllEnvironments = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const environments = await getEnvironments(
      req.user.organizationId
    );

    return res.json({
      success: true,
      data: environments,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch environments",
    });
  }
};

export const getEnvironment = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const environmentId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const environment = await getEnvironmentById(
      req.user.organizationId,
      environmentId
    );

    if (!environment) {
      return res.status(404).json({
        success: false,
        message: "Environment not found",
      });
    }

    return res.json({
      success: true,
      data: environment,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch environment",
    });
  }
};

export const createNewEnvironment = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const {
      name,
      slug,
      baseUrl,
      description,
    } = req.body;

    if (!name || typeof name !== "string") {
      return res.status(400).json({
        success: false,
        message: "Environment name is required",
      });
    }

    const environment = await createEnvironment(
      req.user.organizationId,
      {
        name,
        slug,
        baseUrl,
        description,
      }
    );

    return res.status(201).json({
      success: true,
      message: "Environment created successfully",
      data: environment,
    });
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to create environment",
    });
  }
};

export const updateExistingEnvironment = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const environmentId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const {
      name,
      slug,
      baseUrl,
      description,
      isActive,
    } = req.body;

    const environment = await updateEnvironment(
      req.user.organizationId,
      environmentId,
      {
        name,
        slug,
        baseUrl,
        description,
        isActive,
      }
    );

    return res.json({
      success: true,
      message: "Environment updated successfully",
      data: environment,
    });
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to update environment",
    });
  }
};

export const removeEnvironment = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const environmentId = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;

    const result = await deleteEnvironment(
      req.user.organizationId,
      environmentId
    );

    return res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error(error);

    return res.status(400).json({
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed to delete environment",
    });
  }
};