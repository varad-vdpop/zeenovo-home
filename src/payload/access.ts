import type { Access } from "payload";

export const anyone: Access = () => true;
export const nobody: Access = () => false;
export const signedIn: Access = ({ req }) => Boolean(req.user);
export const admins: Access = ({ req }) => req.user?.role === "admin";

export const publishedOrSignedIn: Access = ({ req }) => (req.user ? true : { _status: { equals: "published" } });

export const adminsOrSelf: Access = ({ req }) => {
  if (!req.user) return false;
  if (req.user.role === "admin") return true;
  return { id: { equals: req.user.id } };
};
