import type { NextApiRequest, NextApiResponse } from "next";
import { verifyToken } from "./auth";

export type AuthenticatedUser = {
  userId: string;
  role: string;
  tenantId: string;
  email: string;
};

export async function requireAuth(req: NextApiRequest, res: NextApiResponse): Promise<AuthenticatedUser | null> {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing or invalid authorization header" });
    return null;
  }
  const token = auth.substring(7);
  try {
    const payload = verifyToken(token) as AuthenticatedUser;
    return payload;
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
    return null;
  }
}