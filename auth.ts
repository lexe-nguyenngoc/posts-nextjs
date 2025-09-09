import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

import api from "./lib/api";
import { InvalidCredentialsError } from "./lib/error";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "email" },
        password: { label: "password", type: "password" }
      },
      authorize: async (credentials) => {
        const { email, password } = credentials as Credentials;

        const response = await api.auth.signInCredentials({ email, password });

        if (!response.success || !response.data)
          throw new InvalidCredentialsError(
            response.error?.message || "Something went wrong!"
          );

        return { ...response.data, name: response.data.username };
      }
    })
  ],
  callbacks: {
    signIn: async ({ user, account }) => {
      if (!account || !user) return false;

      return true;
    },
    session: async ({ session, token }) => {
      session.user.id = token.sub as string;

      return session;
    }
  }
});
