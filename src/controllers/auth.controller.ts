// src/controllers/auth.controller.ts
import { Request, Response } from "express";
import { validateUser, createTokens, blacklistAccessToken, validateRefreshToken, revokeRefreshToken } from "../services/auth.service";
import { verifyToken, signAccessToken } from "../utils/jwt.util";

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "email & password required" });

    const user = await validateUser(email, password);
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const tokens = await createTokens(user);
    return res.json({ user, tokens });
  } catch (err) {
    console.error("Login error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(400).json({ message: "No token provided" });
    }
    const token = authHeader.split(" ")[1];

    // blacklist access token
    await blacklistAccessToken(token);

    // optionally revoke refresh token if provided in body
    const { refreshToken } = req.body;
    if (refreshToken && req.body.userId) {
      await revokeRefreshToken(Number(req.body.userId), refreshToken);
    }

    return res.json({ message: "Logged out" });
  } catch (err) {
    console.error("Logout error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ message: "refreshToken required" });

    // decode refresh token to get user id
    let decoded: any;
    try {
      decoded = verifyToken(refreshToken);
    } catch (err) {
      return res.status(401).json({ message: "Invalid refresh token" });
    }

    const userId = decoded.id;
    const valid = await validateRefreshToken(userId, refreshToken);
    if (!valid) {
      return res.status(401).json({ message: "Refresh token revoked or not found" });
    }

    // issue new access token
    const accessToken = signAccessToken({ id: decoded.id, email: decoded.email, role: decoded.role });
    return res.json({ accessToken });
  } catch (err) {
    console.error("Refresh error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const me = async (req: Request, res: Response) => {
  const anyReq = req as any;
  return res.json({ user: anyReq.user });
};
