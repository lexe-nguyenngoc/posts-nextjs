import React from "react";

import SignInForm from "@/components/forms/sign-in-form";

const SignIn = async () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <SignInForm />
      </div>
    </div>
  );
};

export default SignIn;
