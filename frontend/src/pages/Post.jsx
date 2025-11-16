import React from "react";
import { useParams } from "react-router";
import usePost from "../hooks/usePost";

const Post = () => {
  const { id } = useParams();
  const { isLoading, post } = usePost(id);
  return <div>Post</div>;
};

export default Post;
