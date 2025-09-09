import { signInAction } from "@/actions/auth";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  const body: SignInParams = await req.json();
  const response = await signInAction(body);

  return NextResponse.json(response, {
    status: response.success ? 200 : response.status || 500
  });
};
