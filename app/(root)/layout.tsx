import Header from "@/components/header";
import React from "react";

const RootLayout = ({
  children
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <>
      <Header />

      {children}
    </>
  );
};

export default RootLayout;
