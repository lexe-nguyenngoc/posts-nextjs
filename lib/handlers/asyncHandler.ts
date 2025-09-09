import z, { ZodError } from "zod";

import { BaseError, InvalidCredentialsError } from "../error";

type Callback<TParams extends unknown[], TResult> = (
  ...args: TParams
) => Promise<TResult>;

const asyncHandler =
  <TParams extends unknown[], TResult>(fn: Callback<TParams, TResult>) =>
  async (...args: TParams): Promise<ActionResponse<TResult>> => {
    try {
      const data = await fn(...args);

      return {
        success: true,
        data
      };
    } catch (error) {
      if (error instanceof ZodError) {
        return {
          status: 400,
          success: false,
          error: { message: z.prettifyError(error) }
        };
      }

      if (error instanceof BaseError) {
        return {
          status: error.statusCode,
          success: false,
          error: { message: error.message }
        };
      }

      if (error instanceof InvalidCredentialsError) {
        return {
          status: 400,
          success: false,
          error: { message: error.error }
        };
      }

      return {
        status: 500,
        success: false,
        error: { message: "Something went wrong!" }
      };
    }
  };

export default asyncHandler;
