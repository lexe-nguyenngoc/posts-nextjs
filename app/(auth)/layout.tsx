import authenticate from "@/lib/authenticate";
import { redirect } from "next/navigation";

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await authenticate();

  if (!session) return redirect("/");

  return children;
}
