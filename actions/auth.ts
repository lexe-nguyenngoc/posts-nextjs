"use server";
import bcrypt from "bcrypt";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import db from "@/database/db";

import { ACCESS_COOKIE, BASE_COOKIE } from "@/constants/auth";

import { BaseError } from "@/lib/error";
import asyncHandler from "@/lib/handlers/asyncHandler";
import { signAccessToken } from "@/lib/jwt";
import { signInSchema, signUpSchema } from "@/lib/validation";

export const signUpAction = asyncHandler(async (data: SignUpParams) => {
  const { email, password, username } = signUpSchema.parse(data);

  const existingUser = await db.user.findFirst({
    where: { OR: [{ email }, { username }] },
    select: { email: true, username: true }
  });

  if (existingUser) {
    throw new BaseError(
      400,
      `This ${
        existingUser.email === email ? "email" : "username"
      } is already in use. Please use a different one.`
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await db.user.create({
    data: { email, username, password: hashedPassword }
  });

  const accessToken = signAccessToken({ id: newUser.id });

  const cookie = await cookies();
  cookie.set(ACCESS_COOKIE, accessToken, BASE_COOKIE);

  return {};
});

export const logoutAction = async () => {
  const cookie = await cookies();
  cookie.delete(ACCESS_COOKIE);

  redirect("/sign-in");
};

export const signInAction = asyncHandler(async (params: SignInParams) => {
  const { email, password } = signInSchema.parse(params);

  const existingUser = await db.user.findFirst({ where: { email } });
  if (!existingUser)
    throw new BaseError(401, "Your email or password isn't correct!");

  const passwordMatch = await bcrypt.compare(password, existingUser.password);
  if (!passwordMatch)
    throw new BaseError(401, "Your email or password isn't correct!");

  const accessToken = signAccessToken({ id: existingUser.id });

  const cookie = await cookies();
  cookie.set(ACCESS_COOKIE, accessToken, BASE_COOKIE);

  return {};
});
