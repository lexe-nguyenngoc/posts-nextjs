"use client";

import React from "react";
import { RefreshCcw } from "lucide-react";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { createCommentSchema } from "@/lib/validation";
import { comment } from "@/actions/post";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";

interface CommentFormProps {
  postId: string;
}

type CreateCommentSchemaType = z.infer<typeof createCommentSchema>;

const CommentForm = ({ postId }: CommentFormProps) => {
  const form = useForm<CreateCommentSchemaType>({
    resolver: zodResolver(createCommentSchema),
    defaultValues: { content: "" }
  });

  const handleSubmit = async (data: CreateCommentSchemaType) => {
    await comment(postId, data.content);
    form.reset();
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg">Add a comment</CardTitle>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea placeholder="Content" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <Button
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? (
                <>
                  <RefreshCcw className="mr-2 size-4 animate-spin" />
                  Submitting
                </>
              ) : (
                "Submit"
              )}
            </Button>
          </CardContent>
        </form>
      </Form>
    </Card>
  );
};

export default CommentForm;
