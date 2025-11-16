import Post from "../components/Home/Post";
import CreatePost from "../components/Home/CreatePost";
import useAuth from "../hooks/useAuth";
import Circle from "../components/Home/Circle";
import Sidebar from "../components/Home/Sidebar";
import usePosts from "../hooks/usePosts";
import Loader from "../components/Loader";
import { useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useQueryClient } from "@tanstack/react-query";

const Home = () => {
  const [page, setPage] = useState(1);
  const { authUser, isLoading } = useAuth();
  const { isLoading: postLoading, posts } = usePosts(page);
  const queryClient = useQueryClient();

  const hasMore = posts?.hasMore ?? true;

  const loadMore = () => {
    if (!isLoading) {
      setPage((prev) => prev + 1);
    }
  };

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["posts"] });
  };

  return (
    <>
      <Sidebar />
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        <CreatePost />
        <div className="space-y-2">
          {postLoading ? (
            <Loader />
          ) : (
            <InfiniteScroll
              dataLength={posts?.posts.length}
              next={loadMore}
              hasMore={hasMore}
              loader={<Loader />}
              endMessage={
                <p className="text-center py-4 text-gray-500">
                  No more posts to show
                </p>
              }
              className="space-y-4"
              pullDownToRefresh
              refreshFunction={refresh}
              pullDownToRefreshThreshold={50}
              pullDownToRefreshContent={
                <h3 style={{ textAlign: "center" }}>
                  &#8595; Pull down to refresh
                </h3>
              }
              releaseToRefreshContent={
                <h3 style={{ textAlign: "center" }}>
                  &#8593; Release to refresh
                </h3>
              }
            >
              {posts?.posts.map((post) => (
                <Post key={post._id} post={post} authUser={authUser} />
              ))}
            </InfiniteScroll>
          )}
        </div>
      </div>
      <Circle />
    </>
  );
};

export default Home;
