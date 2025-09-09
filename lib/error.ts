import { CredentialsSignin } from "next-auth";

export class BaseError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

export class InvalidCredentialsError extends CredentialsSignin {
  error: string;

  constructor(message: string) {
    super(message);

    this.error = message;
  }
}
