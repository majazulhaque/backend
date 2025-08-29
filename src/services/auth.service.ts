// src/services/auth.service.ts
import User from "../models/sql/user.model";
import bcrypt from "bcryptjs";
import { signAccessToken, signRefreshToken } from "../utils/jwt.util";
import redis from "../config/redis";

export interface Tokens {
  accessToken: string;
  refreshToken: string;
}

/**
 * Validates a user's credentials (email + password).
 * Returns user instance (without password) on success or null.
 */
export const validateUser = async (email: string, password: string) => {
  const user = await User.findOne({ where: { email } });
  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return null;

  // remove sensitive fields before returning
  const safeUser = user.toJSON();
  delete (safeUser as any).password;
  return safeUser as any;
};

/**
 * Create access and refresh tokens and persist refresh token in Redis.
 * Refresh token stored as key: `refresh:<userId>:<refreshTokenId>` or mapping user->token
 */
export const createTokens = async (user: any): Promise<Tokens> => {
  const payload = { id: user.id, email: user.email, role: user.role };

  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  // store refresh token in redis with TTL equal to refresh token expiry
  // easiest: set key "refresh:<userId>:<refreshToken>" = "1"
  // compute TTL from token expiry by decoding (or use env days)
  // we'll set TTL = 7 days (match REFRESH_TOKEN_EXPIRES_IN)
  const REFRESH_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days default
  await redis.set(`refresh:${user.id}:${refreshToken}`, "1", "EX", REFRESH_TTL_SECONDS);

  return { accessToken, refreshToken };
};

/**
 * Invalidate access token (logout) by adding token to blacklist in Redis.
 * Key: blacklist:<token> with TTL until token.exp.
 */
export const blacklistAccessToken = async (token: string) => {
  try {
    const decoded = (await import("jsonwebtoken")).decode(token) as any;
    if (!decoded || !decoded.exp) {
      // fallback: short TTL
      await redis.set(`bl:${token}`, "1", "EX", 60 * 5);
      return;
    }
    const now = Math.floor(Date.now() / 1000);
    const ttl = decoded.exp - now;
    if (ttl > 0) {
      await redis.set(`bl:${token}`, "1", "EX", ttl);
    } else {
      // token already expired; nothing to do
    }
  } catch (err) {
    console.error("blacklistAccessToken error:", err);
  }
};

export const isTokenBlacklisted = async (token: string) => {
  const exists = await redis.get(`bl:${token}`);
  return !!exists;
};

/**
 * Validate refresh token exists in Redis
 */
export const validateRefreshToken = async (userId: number, refreshToken: string) => {
  const exists = await redis.get(`refresh:${userId}:${refreshToken}`);
  return !!exists;
};

/**
 * Revoke refresh token (e.g. logout)
 */
export const revokeRefreshToken = async (userId: number, refreshToken: string) => {
  await redis.del(`refresh:${userId}:${refreshToken}`);
};
