import { render } from "@testing-library/react";

import formatDate from "@/lib/date";

import PostCard from "./post-card";

describe("<PostCard />", () => {
  const post: Post = {
    id: "1",
    title: "Title",
    content: "post content",
    author: {
      id: "user-1",
      username: "devtest",
      email: "devtest@gmail.com"
    },
    createdAt: new Date(),
    updatedAt: new Date(),
    authorId: "user-1"
  };

  it("should render post-card", () => {
    const element = render(<PostCard data={post} />);

    expect(element.getByText(post.title)).toBeInTheDocument();
    expect(element.getByText(post.author.username)).toBeInTheDocument();
    expect(element.getByText(formatDate(post.updatedAt))).toBeInTheDocument();

    const link = element.getByRole("link", { name: /read post/i });
    expect(link).toBeVisible();
    expect(link).toHaveAttribute("href", expect.stringContaining(post.id));
  });
});
