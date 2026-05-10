import crypto from "crypto";

export const hashString = (input: string): string => {
  return crypto.createHash("sha256").update(input).digest("hex");
};

export const hashObject = (obj: object): string => {
  return hashString(JSON.stringify(obj));
};
