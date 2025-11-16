import React, { useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import millify from "millify";
import { likePost } from "../../../lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const Post = ({ posts, isLoading, user }) => {
  const [commentsOpen, setCommentsOpen] = useState({});
  const { authUser } = useAuth();
  const queryClient = useQueryClient();

  const { mutate: likePostMutation, isPending: likeIsPending } = useMutation({
    mutationFn: likePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
  
  if (isLoading) return <div className="text-center">Loading...</div>;
  if (!posts || posts.length === 0)
    return <div className="text-center text-gray-500">No posts available</div>;

  const toggleComments = (postId) => {
    setCommentsOpen((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  return (
    <div className="bg-base-100 rounded-lg shadow-md p-4 mb-6">
      {posts.map((post) => (
        <div key={post._id} className="mb-4">
          <div className="flex items-center mb-2">
            <div className="avatar">
              <div className="w-10 rounded-full">
                <img
                  src={user?.profile || "https://via.placeholder.com/40"}
                  alt="Profile"
                />
              </div>
            </div>
            <div className="ml-2">
              <h3 className="font-bold">{user?.name || "Unknown User"}</h3>
              <p className="text-sm text-gray-500">
                {post?.title || "No Title"}
              </p>
            </div>
            <span className="ml-auto text-sm text-gray-500">
              {post.time || "2 hours ago"}
            </span>
          </div>
          <p className="mb-2">{post.content}</p>
          {post.media?.length > 0 && (
            <div className="carousel w-full rounded-lg mb-2">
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
          <div className="flex justify-between items-center">
            <button
              className="btn btn-ghost"
              onClick={() => likePostMutation(post._id)}
            >
              {post.likes.includes(authUser._id) ? (
                <FaHeart className="size-6" />
              ) : (
                <FaRegHeart className="size-6" />
              )}
              <span>{millify(post.likes.length)}</span>
            </button>
            <button
              onClick={() => toggleComments(post._id)}
              className="hover:text-blue-700"
            >
              Comments ({post.comments?.length || 0})
            </button>
          </div>
          {commentsOpen[post._id] && post.comments && (
            <div className="mt-2">
              {post.comments.map((comment) => (
                <div
                  key={comment.id}
                  className="bg-base-200 p-2 rounded-md mb-2"
                >
                  <div className="flex items-center mb-1">
                    <div className="avatar">
                      <div className="w-8 rounded-full">
                        <img
                          src={
                            comment.user?.profilePic ||
                            "https://via.placeholder.com/32"
                          }
                          alt="Commenter"
                        />
                      </div>
                    </div>
                    <h4 className="font-bold ml-2">
                      {comment.user?.name || "Unknown"}
                    </h4>
                    <span className="ml-auto text-sm text-gray-500">
                      {comment.time}
                    </span>
                  </div>
                  <p>{comment.text}</p>
                  <div className="flex justify-between mt-1 text-sm text-gray-500">
                    <span>Like ({comment.likes || 0})</span>
                    <span>Reply</span>
                    <span>View {comment.replies?.length || 0} replies</span>
                  </div>
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="ml-4 mt-2">
                      {comment.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className="bg-base-100 p-2 rounded-md mb-2"
                        >
                          <div className="flex items-center mb-1">
                            <div className="avatar">
                              <div className="w-8 rounded-full">
                                <img
                                  src={
                                    reply.user?.profilePic ||
                                    "https://via.placeholder.com/32"
                                  }
                                  alt="Replier"
                                />
                              </div>
                            </div>
                            <h4 className="font-bold ml-2">
                              {reply.user?.name || "Unknown"}
                            </h4>
                            <span className="ml-auto text-sm text-gray-500">
                              {reply.time}
                            </span>
                          </div>
                          <p>{reply.text}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <span className="text-sm text-gray-500 cursor-pointer">
                Load more comments
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Post;
