import z from "zod";

vi.mock("next-auth", () => {
  class CredentialsSignin extends Error {}
  return {
    CredentialsSignin
  };
});

import { BaseError, InvalidCredentialsError } from "../error";
import asyncHandler from "./asyncHandler";

describe("asyncHandler()", () => {
  it("should return success response when an async fn return data", async () => {
    const data = await asyncHandler(async () => "Hello world")();

    expect(data).toMatchObject({ success: true, data: "Hello world" });
  });

  it("should return error response when an async fn throw error", async () => {
    const data = await asyncHandler(async () => {
      throw new Error("Something went wrong");
    })();

    expect(data).toMatchObject({
      status: 500,
      success: false,
      error: { message: "Something went wrong!" }
    });
  });

  it("should return error response when an async fn throw base-error", async () => {
    const data = await asyncHandler(async () => {
      throw new BaseError(400, "Something went wrong!");
    })();

    expect(data).toMatchObject({
      status: 400,
      success: false,
      error: { message: "Something went wrong!" }
    });
  });

  it("should return error response when an async fn throw zod error", async () => {
    const data = await asyncHandler(async () => {
      const schema = z.object({
        name: z.string().min(1, "This field is required")
      });
      schema.parse({ name: "" });
    })();

    expect(data).toMatchObject({
      status: 400,
      success: false,
      error: { message: "✖ This field is required\n  → at name" }
    });
  });

  it("should return error response when an async fn throw InvalidCredentialsError", async () => {
    const data = await asyncHandler(async () => {
      throw new InvalidCredentialsError("InvalidCredentialsError");
    })();

    expect(data).toMatchObject({
      status: 400,
      success: false,
      error: { message: "InvalidCredentialsError" }
    });
  });
});
