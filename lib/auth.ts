import { cookies } from "next/headers";
import { cache } from "react";

import { ACCESS_COOKIE } from "@/constants/auth";
import db from "@/database/db";
import { verifyAccessToken } from "./jwt";

const UNAUTHORIZED_DATA = { isAuth: false, userInfo: null };

export const auth = cache(async () => {
  const cookie = await cookies();
  const accessToken = cookie.get(ACCESS_COOKIE);

  if (!accessToken || !accessToken.value) return UNAUTHORIZED_DATA;

  const payload = verifyAccessToken(accessToken.value);

  if (!payload.isValid) return UNAUTHORIZED_DATA;

  const user = await db.user.findFirst({ where: { id: payload.data!.id } });
  if (!user) return UNAUTHORIZED_DATA;

  return { isAuth: true, userInfo: user };
});
