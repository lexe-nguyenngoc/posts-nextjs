import { auth } from "@/auth";

const authenticate = async (): Promise<
  { isActive: true; user: SessionInfo } | { isActive: false }
> => {
  const session = await auth();

  if (!session || new Date(session.expires) <= new Date())
    return { isActive: false };

  return { isActive: true, user: session.user as SessionInfo };
};

export default authenticate;
