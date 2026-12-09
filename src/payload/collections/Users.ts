import { APIError, type CollectionBeforeChangeHook, type CollectionBeforeDeleteHook, type CollectionConfig, type PayloadRequest } from "payload";
import type { User } from "@/payload-types";
import { admins, adminsOrSelf, signedIn } from "../access";

const roles = [
  { label: "Admin", value: "admin" },
  { label: "Editor", value: "editor" },
] as const satisfies { label: string; value: User["role"] }[];

async function refuseRemovingLastAdmin(req: PayloadRequest, user: Pick<User, "role"> | undefined) {
  if (user?.role !== "admin") return;
  const { totalDocs } = await req.payload.count({ collection: "users", where: { role: { equals: "admin" } }, req, overrideAccess: true });
  if (totalDocs <= 1) throw new APIError("Keep at least one admin. Make someone else an admin first.", 400, undefined, true);
}

const keepLastAdmin: CollectionBeforeDeleteHook = async ({ id, req }) =>
  refuseRemovingLastAdmin(req, await req.payload.findByID({ collection: "users", id, depth: 0, req, overrideAccess: true }));

const keepRolesWithAdmins: CollectionBeforeChangeHook<User> = async ({ data, req, operation, originalDoc }) => {
  if (req.user?.role === "admin") {
    if (operation === "update" && data.role === "editor") await refuseRemovingLastAdmin(req, originalDoc);
    return data;
  }
  if (operation === "create") {
    const { totalDocs } = await req.payload.count({ collection: "users", req, overrideAccess: true });
    return { ...data, role: totalDocs === 0 ? "admin" : "editor" };
  }
  return { ...data, role: originalDoc?.role ?? "editor" };
};

export const Users: CollectionConfig<"users"> = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email", defaultColumns: ["name", "email", "role"] },
  access: { read: signedIn, create: admins, update: adminsOrSelf, delete: admins },
  hooks: { beforeChange: [keepRolesWithAdmins], beforeDelete: [keepLastAdmin] },
  fields: [
    { name: "name", type: "text" },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      saveToJWT: true,
      access: { update: ({ req }) => req.user?.role === "admin" },
      options: [...roles],
      admin: { description: "Admins also manage users and site settings. Only an admin can change a role." },
    },
  ],
};
