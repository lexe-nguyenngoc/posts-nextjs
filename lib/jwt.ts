import jwt from "jsonwebtoken";

const ACCESS_TOKEN = process.env.JWT_SECRET || "dev_access_secret";

export const signAccessToken = (payload: JWTPayload) => {
  return jwt.sign(payload, ACCESS_TOKEN, { expiresIn: "1day" });
};

export const verifyAccessToken = (
  token: string
): { isValid: boolean; data?: JWTPayload } => {
  try {
    const data = jwt.verify(token, ACCESS_TOKEN);

    return { isValid: true, data: data as JWTPayload };
  } catch {
    return { isValid: false };
  }
};
