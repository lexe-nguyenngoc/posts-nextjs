import { getPosts } from "@/actions/post";
import { POST_OPTIONS } from "@/constants/filter";

import LocalSearch from "@/components/local-search";
import Filter from "@/components/filter";
import DataRenderer from "@/components/data-renderer";
import PostCard from "@/components/cards/post-card";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious
} from "@/components/ui/pagination";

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
            <LocalSearch />
            <Filter options={POST_OPTIONS} />
          </div>

          {search && (
            <p className="text-sm text-muted-foreground mt-2">
              Found {posts.length} post
              {posts.length !== 1 ? "s" : ""} matching &quot;{search}&quot;
            </p>
          )}
        </div>

        <DataRenderer
          empty={{
            message: search
              ? `We couldn't find any posts matching "${search}". Try different keywords or browse all posts.`
              : "No posts are available at the moment."
          }}
          data={posts}
          render={(posts) => (
            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-4">
                {posts.map((post) => (
                  <PostCard key={post.id} data={post} />
                ))}
              </div>

              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href={`/?page=${page - 1}&limit=${limit}`}
                      aria-disabled={disablePrev}
                      tabIndex={disablePrev ? -1 : 0}
                      className={
                        disablePrev ? "pointer-events-none opacity-50" : ""
                      }
                    />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext
                      href={`/?page=${page + 1}&limit=${limit}`}
                      aria-disabled={disableNext}
                      tabIndex={disableNext ? -1 : 0}
                      className={
                        disableNext ? "pointer-events-none opacity-50" : ""
                      }
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </>
          )}
        />
      </div>
    </div>
  );
};

export default Home;
