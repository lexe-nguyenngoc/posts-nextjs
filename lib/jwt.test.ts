import jwt from "jsonwebtoken";
import { describe, expect, it } from "vitest";

import { signAccessToken, verifyAccessToken } from "./jwt";

describe("JWT helpers", () => {
  const payload: JWTPayload = { id: "user123" };

  it("should generate a valid access token and verify successfully", () => {
    const token = signAccessToken(payload);
    const result = verifyAccessToken(token);

    expect(result.isValid).toBe(true);
    expect(result.data).toMatchObject(payload);
  });

  it("should return isValid=false when verifying an invalid access token", () => {
    const result = verifyAccessToken("invalid.token.here");
    expect(result.isValid).toBe(false);
    expect(result.data).toBeUndefined();
  });

  it("should return isValid=false when verifying an expired access token", () => {
    const shortToken = jwt.sign(
      payload,
      process.env.JWT_SECRET || "dev_access_secret",
      {
        expiresIn: "1s"
      }
    );

    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const result = verifyAccessToken(shortToken);
        expect(result.isValid).toBe(false);
        resolve();
      }, 1500);
    });
  });
});
