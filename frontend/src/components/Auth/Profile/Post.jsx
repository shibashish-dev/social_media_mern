import React from "react";
import Loader from "../../Loader";
import { RxHamburgerMenu } from "react-icons/rx";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaEdit } from "react-icons/fa";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost } from "../../../lib/api";
const Post = ({ posts, isLoading }) => {
  if (isLoading) return <Loader />;
  if (!posts || posts.length === 0) {
    return <div className="text-center text-gray-500">No posts available</div>;
  }
  const queryClient = useQueryClient();
  const {
    mutate: deletePostMutation,
    isPending: deleteIsPending,
    error: deleteError,
  } = useMutation({
    mutationFn: (postId) => deletePost(postId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authPosts"] });
    },
  });
  return (
    <div className="bg-base-100 rounded-2xl shadow-xl p-6 mb-6">
      <h3 className="text-xl font-bold mb-4">Your Posts</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {posts.map((post) => (
          <div key={post._id} className="card bg-base-100 shadow-md">
            <div className="card-body p-4">
              <div className="flex  gap-2 mb-4 justify-between items-start">
                <div className="flex flex-col justify-between">
                  <h2 className="card-title text-lg">{post.title}</h2>
                  <p
                    className="text-sm text-gray-600 mb-2 line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />
                </div>
                <details className="dropdown dropdown-right">
                  <summary className="btn m-1">
                    <RxHamburgerMenu />
                  </summary>
                  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-auto p-2 shadow-sm">
                    <li>
                      <a className="link">
                        <FaEdit />
                      </a>
                    </li>
                    <li>
                      <button
                        onClick={() => deletePostMutation(post._id)}
                        className="link link-error"
                      >
                        <FaRegTrashCan />
                      </button>
                    </li>
                  </ul>
                </details>
              </div>

              {post.media?.length > 0 && (
                <div className="carousel w-full rounded-lg">
                  {post.media.map((media, idx) => (
                    <div
                      key={idx}
                      id={`slide-${post._id}-${idx}`}
                      className="carousel-item relative w-full"
                    >
                      {media.type === "image" ? (
                        <img
                          src={media.url}
                          alt={`media-${idx}`}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                      ) : (
                        <video
                          controls
                          src={media.url}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                      )}

                      {/* Navigation buttons */}
                      {post.media.length > 1 && (
                        <div className="absolute flex justify-between transform -translate-y-1/2 left-2 right-2 top-1/2">
                          <a
                            href={`#slide-${post._id}-${
                              (idx - 1 + post.media.length) % post.media.length
                            }`}
                            className="btn btn-circle btn-sm"
                          >
                            ❮
                          </a>
                          <a
                            href={`#slide-${post._id}-${
                              (idx + 1) % post.media.length
                            }`}
                            className="btn btn-circle btn-sm"
                          >
                            ❯
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Post;
