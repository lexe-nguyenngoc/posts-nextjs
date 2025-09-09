import queryString from "query-string";

import { getPosts } from "@/actions/post";
import { POST_OPTIONS } from "@/constants/filter";

import LocalSearch from "@/components/local-search";
import DataRenderer from "@/components/data-renderer";
import PostCard from "@/components/cards/post-card";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious
} from "@/components/ui/pagination";
import Filter from "@/components/filter";

const Home = async ({ searchParams }: RouteParams) => {
  const params = await searchParams;

  const page = +params.page || 1;
  const limit = +params.limit || 10;
  const { search, filter } = params;
  const { data } = await getPosts({ page, limit, search, filter });

  const { pagination, posts } = data!;

  const totalPages = Math.ceil(pagination.totalItems / pagination.limit);
  const disableNext = pagination.page >= totalPages;
  const disablePrev = pagination.page <= 1;

  const generateNewPage = (page: number) => {
    const url = queryString.stringifyUrl({
      url: "/",
      query: { ...params, page }
    });

    return url;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Latest Posts
          </h1>
          <p className="text-muted-foreground">
            Discover the latest articles and updates
          </p>
        </header>

        <div className="mb-6">
          <div className="flex md:items-center md:justify-between flex-col md:flex-row gap-2">
            <LocalSearch route="/" />
            <Filter options={POST_OPTIONS} />
          </div>

          {search && (
            <p className="text-sm text-muted-foreground mt-2">
              Found {pagination.totalItems} post
              {pagination.totalItems !== 1 ? "s" : ""} matching &quot;{search}
              &quot;
            </p>
          )}
        </div>

        <DataRenderer
          empty={{
            message: "No posts are available at the moment.",
            button: { href: "/", label: " Clear search and show all posts" }
          }}
          data={posts}
          render={(posts) => (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-4">
              {posts.map((post) => (
                <PostCard key={post.id} data={post} />
              ))}
            </div>
          )}
        />

        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href={generateNewPage(page - 1)}
                aria-disabled={disablePrev}
                tabIndex={disablePrev ? -1 : 0}
                className={disablePrev ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>
            <PaginationItem>
              <PaginationNext
                href={generateNewPage(page + 1)}
                aria-disabled={disableNext}
                tabIndex={disableNext ? -1 : 0}
                className={disableNext ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
};

export default Home;
