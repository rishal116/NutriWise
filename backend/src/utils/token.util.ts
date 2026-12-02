import type { Response, CookieOptions } from "express";
import jwt, { type SignOptions } from "jsonwebtoken";

import { jwtConfig } from "../configs/jwt.config";
import { UserRole } from "../enums/user.enum";

export const generateTokens = (userId: string, activeRole: UserRole) => {
  const payload = {
    userId,
    activeRole,
  };

  const accessToken = jwt.sign(payload, jwtConfig.accessToken.secret, {
    expiresIn: jwtConfig.accessToken.expiresIn,
  } as SignOptions);

  const refreshToken = jwt.sign(payload, jwtConfig.refreshToken.secret, {
    expiresIn: jwtConfig.refreshToken.expiresIn,
  } as SignOptions);

  return {
    accessToken,
    refreshToken,
  };
};

const getAuthCookieOptions = (): CookieOptions => {
  const isProduction = process.env.NODE_ENV === "production";
  const cookieDomain = process.env.COOKIE_DOMAIN?.trim();

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    path: "/",
    ...(cookieDomain ? { domain: cookieDomain } : {}),
  };
};

export const setAuthCookies = (res: Response, refreshToken: string): void => {
  res.cookie("refreshToken", refreshToken, {
    ...getAuthCookieOptions(),
    maxAge: jwtConfig.refreshToken.cookieMaxAge,
  });
};

export const clearAuthCookies = (res: Response): void => {
  res.clearCookie("refreshToken", getAuthCookieOptions());
};
