import { redirect } from "next/navigation";
import type React from "react";

import CreatePostForm from "@/components/forms/create-post-form";

import authenticate from "@/lib/authenticate";

const CreatePost = async () => {
  const session = await authenticate();

  if (!session.isActive) return redirect("/sign-in");

  return (
    <div className="bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Create New Post
          </h1>
          <p className="text-muted-foreground">
            Share your knowledge with the community
          </p>
        </div>

        <CreatePostForm />
      </div>
    </div>
  );
};

export default CreatePost;
