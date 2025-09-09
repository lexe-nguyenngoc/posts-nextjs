"use server";
import bcrypt from "bcrypt";

import db from "@/database/db";

import { BaseError } from "@/lib/error";
import asyncHandler from "@/lib/handlers/asyncHandler";
import { signInSchema, signUpSchema } from "@/lib/validation";
import { signIn, signOut } from "@/auth";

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
  await db.user.create({
    data: { email, username, password: hashedPassword }
  });

  await signIn("credentials", {
    email,
    password,
    redirect: false
  });

  return null;
});

export const logoutAction = async () => {
  await signOut();
};

export const signInAction = asyncHandler(async (params: SignInParams) => {
  const { email, password } = signInSchema.parse(params);

  const existingUser = await db.user.findFirst({
    where: { email },
    select: { id: true, email: true, username: true, password: true }
  });
  if (!existingUser)
    throw new BaseError(401, "Your email or password isn't correct!");

  const { password: hashedPassword, ...userInfo } = existingUser;

  const passwordMatch = await bcrypt.compare(password, hashedPassword);
  if (!passwordMatch)
    throw new BaseError(401, "Your email or password isn't correct!");

  return userInfo;
});

export const signInWithCredentials = asyncHandler(
  async (params: SignInParams) => {
    await signIn("credentials", { ...params, redirect: false });
    return null;
  }
);
