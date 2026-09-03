import { prisma } from "../lib/prisma";

export const getOrganization = async (
  organizationId: string
) => {
  const organization = await prisma.organization.findUnique({
    where: {
      id: organizationId,
    },
    include: {
      _count: {
        select: {
          members: true,
          monitors: true,
          environments: true,
          incidents: true,
        },
      },
    },
  });

  if (!organization) {
    throw new Error("Organization not found");
  }

  return organization;
};

export const getOrganizationMembers = async (
  organizationId: string
) => {
  return prisma.organizationMember.findMany({
    where: {
      organizationId,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          avatarUrl: true,
          createdAt: true,
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
  });
};

export const addOrganizationMember = async (
  organizationId: string,
  email: string,
  role: "ADMIN" | "ENGINEER" | "VIEWER"
) => {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await prisma.user.findUnique({
    where: {
      email: normalizedEmail,
    },
  });

  if (!user) {
    throw new Error(
      "User does not exist. Ask them to register first."
    );
  }

  const existingMembership =
    await prisma.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          userId: user.id,
          organizationId,
        },
      },
    });

  if (existingMembership) {
    throw new Error(
      "User is already a member of this organization"
    );
  }

  return prisma.organizationMember.create({
    data: {
      userId: user.id,
      organizationId,
      role,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          avatarUrl: true,
        },
      },
    },
  });
};

export const updateMemberRole = async (
  organizationId: string,
  memberUserId: string,
  role: "ADMIN" | "ENGINEER" | "VIEWER"
) => {
  const membership =
    await prisma.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          userId: memberUserId,
          organizationId,
        },
      },
    });

  if (!membership) {
    throw new Error("Organization member not found");
  }

  if (membership.role === "OWNER") {
    throw new Error("The owner role cannot be changed");
  }

  return prisma.organizationMember.update({
    where: {
      userId_organizationId: {
        userId: memberUserId,
        organizationId,
      },
    },
    data: {
      role,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
          avatarUrl: true,
        },
      },
    },
  });
};

export const removeOrganizationMember = async (
  organizationId: string,
  memberUserId: string
) => {
  const membership =
    await prisma.organizationMember.findUnique({
      where: {
        userId_organizationId: {
          userId: memberUserId,
          organizationId,
        },
      },
    });

  if (!membership) {
    throw new Error("Organization member not found");
  }

  if (membership.role === "OWNER") {
    throw new Error("The organization owner cannot be removed");
  }

  await prisma.organizationMember.delete({
    where: {
      userId_organizationId: {
        userId: memberUserId,
        organizationId,
      },
    },
  });

  return {
    userId: memberUserId,
    removed: true,
  };
};