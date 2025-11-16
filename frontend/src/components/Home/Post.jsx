import React, { useState } from "react";
import {
  FaHeart,
  FaRegBookmark,
  FaRegCommentDots,
  FaRegHeart,
} from "react-icons/fa";
import { formatDistanceToNow } from 'date-fns'
import millify from "millify";
import MediaCarousel from "./MediaCarousel";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { likePost, sendCircleRequest } from "../../lib/api";
import { Link } from 'react-router';

const Post = ({ post, authUser }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const toggleReadMore = () => {
    setIsExpanded(!isExpanded);
  };
  const queryClient = useQueryClient();
  const postText = post.content;
  const shortText = post.content.substring(0, 50) + "...";
  const { mutate: sendRequestMutation, isPending } = useMutation({
    mutationFn: sendCircleRequest,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["getOutgoingCircleReq"] }),
  });

  const { mutate: likePostMutation, isPending: likeIsPending } = useMutation({
    mutationFn: likePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  return (
    <div className="card bg-base-200 shadow-xl">
      <div className="card-body">
        <div className="flex items-center justify-between pace-x-4">
          <div className="flex items-center space-x-4">
            <div className="avatar">
              <div className="w-12 rounded-full">
                <img
                  src={post.author.profile || "https://picsum.photos/50/50"}
                  alt="User"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2 justify-between">
               <Link to={`/profile/${post.author._id}`}> <h3 className="text-lg font-bold">{post.author.name}</h3> </Link>
                <span className=" text-sm text-gray-400">posted an update</span>
              </div>
              <p className="text-sm text-gray-600">{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</p>
            </div>
          </div>
          <div>
            {authUser._id !== post.author._id &&
              !authUser.circles.some(
                (circle) => circle._id === post.author._id
              ) && (
                <button
                  className="btn btn-ghost"
                  onClick={() => sendRequestMutation(post.author._id)}
                >
                  + invite
                </button>
              )}
          </div>
        </div>
        <div className="mt-4">
          <h3 className="font-bold text-lg text-pretty text-primary mb-3">{post.title}</h3>
          {isExpanded ? (
            <p dangerouslySetInnerHTML={{ __html: postText }} />
          ) : (
            <p dangerouslySetInnerHTML={{ __html: shortText }} />
          )}
          <span
            className="text-primary cursor-pointer hover:underline font-bold"
            onClick={toggleReadMore}
          >
            {isExpanded ? "Read less" : "Read more"}
          </span>
        </div>

        <MediaCarousel media={post.media} postId={post._id} />

        <div className="flex space-x-4 mt-4">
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
          <button className="btn btn-ghost">
            <FaRegCommentDots className="size-6" />{" "}
            <span>{millify(post.comments.length)}</span>
          </button>
          <button className="btn btn-ghost ml-auto">
            <FaRegBookmark className="size-6" />
          </button>
        </div>
        <div className="mt-4 flex items-center space-x-4">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img
                src={authUser.profile || "https://picsum.photos/40/40"}
                alt="User Comment"
              />
            </div>
          </div>
          <input
            type="text"
            placeholder="Write your comment..."
            className="input input-bordered w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Post;
