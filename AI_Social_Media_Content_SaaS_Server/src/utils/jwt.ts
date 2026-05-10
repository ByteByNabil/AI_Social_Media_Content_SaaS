import jwt from "jsonwebtoken";

const getSecret = (): string => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is not defined");
  return secret;
};

export const generateToken = (payload: object): string => {
  const expiry = process.env.JWT_EXPIRES_IN ?? "7d";
  // Use a two-step sign to satisfy exactOptionalPropertyTypes
  return jwt.sign(payload, getSecret(), { expiresIn: expiry as unknown as number });
};

export const verifyToken = (token: string): object | string => {
  return jwt.verify(token, getSecret());
};
