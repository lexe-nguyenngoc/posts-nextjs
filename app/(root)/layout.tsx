import { SessionProvider } from "next-auth/react";
import React from "react";

import Header from "@/components/header";

const RootLayout = ({
  children
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <SessionProvider>
      <Header />

      {children}
    </SessionProvider>
  );
};

export default RootLayout;
