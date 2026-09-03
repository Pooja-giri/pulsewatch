import { prisma } from "../lib/prisma";

interface CreateEnvironmentInput {
  name: string;
  slug?: string;
  baseUrl?: string;
  description?: string;
}

interface UpdateEnvironmentInput {
  name?: string;
  slug?: string;
  baseUrl?: string;
  description?: string;
  isActive?: boolean;
}

const generateSlug = (value: string): string => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

export const getEnvironments = async (
  organizationId: string
) => {
  return prisma.environment.findMany({
    where: {
      organizationId,
    },
    orderBy: {
      createdAt: "asc",
    },
    include: {
      _count: {
        select: {
          monitors: true,
        },
      },
    },
  });
};

export const getEnvironmentById = async (
  organizationId: string,
  environmentId: string
) => {
  return prisma.environment.findFirst({
    where: {
      id: environmentId,
      organizationId,
    },
    include: {
      _count: {
        select: {
          monitors: true,
        },
      },
    },
  });
};

export const createEnvironment = async (
  organizationId: string,
  input: CreateEnvironmentInput
) => {
  const slug = generateSlug(input.slug || input.name);

  const existing = await prisma.environment.findUnique({
    where: {
      organizationId_slug: {
        organizationId,
        slug,
      },
    },
  });

  if (existing) {
    throw new Error(
      "An environment with this name already exists"
    );
  }

  return prisma.environment.create({
    data: {
      name: input.name.trim(),
      slug,
      baseUrl: input.baseUrl?.trim() || null,
      description: input.description?.trim() || null,
      organizationId,
    },
  });
};

export const updateEnvironment = async (
  organizationId: string,
  environmentId: string,
  input: UpdateEnvironmentInput
) => {
  const environment = await prisma.environment.findFirst({
    where: {
      id: environmentId,
      organizationId,
    },
  });

  if (!environment) {
    throw new Error("Environment not found");
  }

  let slug = environment.slug;

  if (input.slug || input.name) {
    slug = generateSlug(input.slug || input.name || environment.name);
  }

  const duplicate = await prisma.environment.findFirst({
    where: {
      organizationId,
      slug,
      NOT: {
        id: environmentId,
      },
    },
  });

  if (duplicate) {
    throw new Error(
      "Another environment already uses this name"
    );
  }

  return prisma.environment.update({
    where: {
      id: environmentId,
    },
    data: {
      name: input.name?.trim(),
      slug,
      baseUrl:
        input.baseUrl !== undefined
          ? input.baseUrl.trim() || null
          : undefined,
      description:
        input.description !== undefined
          ? input.description.trim() || null
          : undefined,
      isActive: input.isActive,
    },
  });
};

export const deleteEnvironment = async (
  organizationId: string,
  environmentId: string
) => {
  const environment = await prisma.environment.findFirst({
    where: {
      id: environmentId,
      organizationId,
    },
    include: {
      _count: {
        select: {
          monitors: true,
        },
      },
    },
  });

  if (!environment) {
    throw new Error("Environment not found");
  }

  if (environment._count.monitors > 0) {
    throw new Error(
      "Cannot delete an environment that contains monitors"
    );
  }

  await prisma.environment.delete({
    where: {
      id: environmentId,
    },
  });

  return {
    message: "Environment deleted successfully",
  };
};