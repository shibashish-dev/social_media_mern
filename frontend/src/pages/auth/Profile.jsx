import React from "react";
import UserInfo from "../../components/Auth/Profile/UserInfo";
import Activity from "../../components/Auth/Profile/Activity";
import Post from "../../components/Auth/Profile/Post";
import useAuth from "../../hooks/useAuth";

import { HiPencilAlt } from "react-icons/hi";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getUserPosts, uploadCoverPic } from "../../lib/api";
import useAuthPosts from "../../hooks/useAuthPosts";
const Profile = () => {
  const { authUser, isLoading } = useAuth();
  const { isLoading: isAuthPostsLoading, authPosts } = useAuthPosts(
    authUser?._id
  );
  const [cover, setCover] = useState(
    authUser.coverPic || "https://picsum.photos/600/400?random=1"
  );

  const queryClient = useQueryClient();
  const {
    mutate: coverPicMutation,
    isPending: updateIsPending,
    error: updateError,
  } = useMutation({
    mutationFn: uploadCoverPic,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });

  return (
    <div className="w-full bg-base-200 min-h-[calc(100vh-64px)] overflow-x-hidden">
      {/* Banner */}
      <div
        className={"w-full h-60 md:h-72 relative bg-cover bg-center"}
        style={{
          backgroundImage: `url(${cover})`,
        }}
      >
        {/* Bottom right button for changing cover */}
        <button
          className="absolute top-4 right-4 btn btn-primary btn-sm"
          onClick={() => document.getElementById("coverPicUpload").click()}
        >
          <HiPencilAlt />
        </button>
        <input
          type="file"
          id="coverPicUpload"
          className="hidden"
          accept="image/*"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              const file = e.target.files[0];
              setCover(URL.createObjectURL(file));
              const formData = new FormData();
              formData.append("cover", e.target.files[0]);
              coverPicMutation(formData, {
                onError: (error) => {
                  console.error("Error uploading cover pic:", error);
                },
              });
            }
          }}
        />
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6 -mt-24">
          {/* Main Content */}
          <div className="flex-1">
            {/* User Info Card */}
            <div className="mb-6">
              <UserInfo user={authUser} isLoading={isLoading} />
            </div>

            {/* Posts Section */}
            <Post posts={authPosts} isLoading={isAuthPostsLoading} />
          </div>

          {/* Right Sidebar */}
          <div className="w-full lg:w-[320px] shrink-0 space-y-6 z-10">
            <Activity />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
