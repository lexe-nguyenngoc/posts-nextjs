import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await auth();

  if (user.isAuth) return redirect("/");
  return children;
}
