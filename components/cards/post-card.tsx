import React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PostCardProps {
  data: Post;
}

const PostCard = ({ data }: PostCardProps) => {
  return (
    <Card
      key={data.id}
      className="bg-card border-border hover:shadow-lg transition-shadow duration-200"
    >
      <CardHeader className="pb-3">
        <CardTitle className="text-xl font-bold text-card-foreground leading-tight">
          {data.title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            <p className="font-medium">{data.author.username}</p>
            <p>{new Date(data.updatedAt).toLocaleDateString()}</p>
          </div>
          <Button
            variant="default"
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Link href={`/posts/${data.id}`}>Read More</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PostCard;
