import { ArrowLeft, MessageCircle } from "lucide-react";
import Link from "next/link";

import { getPostDetail } from "@/actions/post";

import CommentForm from "@/components/forms/comment-form";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

const PostDetail = async ({ params }: RouteParams) => {
  const { id } = await params;
  const user = await auth();

  const response = await getPostDetail(id);

  if (!response.success) {
    return redirect("/404");
  }

  const data = response.data!;

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to posts
      </Link>

      {/* Post header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-foreground leading-tight text-balance">
          {data.title}
        </h1>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-primary text-primary-foreground">
                {data.author.username
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-foreground">
                {data.author.username}
              </p>
              <p className="text-sm text-muted-foreground">
                {new Date(data.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-2 bg-transparent"
            >
              <MessageCircle className="w-4 h-4" />
              {data.comments.length}
            </Button>
          </div>
        </div>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="p-8">
          <div
            className="prose prose-gray max-w-none dark:prose-invert"
            dangerouslySetInnerHTML={{ __html: data.content }}
          />
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">
          Comments ({data.comments.length})
        </h2>

        {user.isAuth && <CommentForm postId={id} />}

        <div className="space-y-4">
          {data.comments.map((comment) => (
            <Card key={comment.id} className="bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      {comment.author.username
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-foreground">
                          {comment.author.username}{" "}
                          {user.userInfo?.id === comment.authorId && "(You)"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <p className="text-foreground leading-relaxed">
                      {comment.content}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
