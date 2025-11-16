import React from "react";
import { FaCamera, FaMapPin } from "react-icons/fa";
import { LiaBirthdayCakeSolid } from "react-icons/lia";
import { FaPenToSquare } from "react-icons/fa6";

import useAuth from "../../../hooks/useAuth";
import Loader from "../../Loader";
import EditProfile from "../../Modals/EditProfile";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUser } from "../../../lib/api";
import { MdVerified } from "react-icons/md";
const UserInfo = () => {
  const { authUser, isLoading } = useAuth();
  const queryClient = useQueryClient();

  const [img, setImg] = useState(
    authUser?.profile || "https://i.pravatar.cc/150?img=32"
  );

  const {
    mutate: updateUserMutation,
    isPending: updateIsPending,
    error: updateError,
  } = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });
  if (isLoading) return <Loader />;
  return (
    <>
      <div className="bg-base-100 shadow-xl rounded-2xl p-6 pt-12 relative">
        {/* Avatar with upload functionality */}
        <div className="absolute -top-12 left-6">
          <div className="avatar relative w-24 h-24">
            <div className="w-full h-full rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 shadow-lg overflow-hidden">
              <img
                src={img}
                alt={authUser?.name || "Profile Image"}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Camera Icon - outside bottom right */}
            <label
              htmlFor="profile-upload"
              className="absolute -bottom-0 -right-0 bg-white rounded-full p-1 shadow-md cursor-pointer z-10 border"
            >
              <FaCamera className="text-gray-700 w-4 h-4" />
            </label>

            <input
              type="file"
              id="profile-upload"
              className="hidden"
              accept="image/*"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  // handle upload
                  setImg(URL.createObjectURL(e.target.files[0]));
                  const formData = new FormData();
                  formData.append("profile", e.target.files[0]);
                  updateUserMutation(formData);
                }
              }}
            />
          </div>
        </div>

        {/* User Details and Circles - Flex Layout */}
        <div className="flex justify-between">
          {/* Left Side - User Info */}
          <div className="ml-32 w-full">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-2xl font-bold">
                {authUser?.name || "Loading..."}
              </h2>
              <span className="text-primary text-sm bg-primary/10 px-2 py-1 rounded-full">
                @{authUser?.name.split(" ").join("").toLowerCase() || "user"}
              </span> <span>{authUser?.isAdmin ? <span className="text-sm text-gray-600"><MdVerified /></span> : "" }</span>
            </div>

            <div className="flex flex-col gap-3 mb-4 w-full">
              <div className="group w-full">
                <div className="flex items-start justify-between w-full gap-2">
                  <p className="text-sm text-gray-600 flex-1 whitespace-pre-wrap">
                    {authUser?.bio || "No bio available."}
                  </p>
                  <button
                    className="btn btn-ghost btn-xs rounded-full opacity-0 group-hover:opacity-100 transition-opacity mt-1 shrink-0"
                    onClick={() =>
                      document.getElementById("edit_profile").showModal()
                    }
                  >
                    <FaPenToSquare className="text-primary" />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <FaMapPin className="text-primary" />
                {authUser?.location?.length > 0 ? (
                  authUser?.location.map((location, index) => (
                    <p key={index} className="text-sm">
                      {location.city}, {location.state}, {location.country}
                    </p>
                  ))
                ) : (
                  <p className="text-sm">Location not specified.</p>
                )}
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <LiaBirthdayCakeSolid className="text-primary" />
                {authUser?.dateOfBirth ? (
                  <p className="text-sm">
                    {new Date(authUser.dateOfBirth).toLocaleDateString()}
                  </p>
                ) : (
                  <p className="text-sm">Date of birth not specified.</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Circles */}
          <div className="flex flex-col gap-4 items-center justify-center p-4 rounded-xl w-60">
            <button
              className="btn btn-primary"
              onClick={() =>
                document.getElementById("edit_profile").showModal()
              }
            >
              Edit Profile
            </button>
            <EditProfile id={"edit_profile"} user={authUser} loading={updateIsPending} />

            <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
              <span className="badge badge-primary">
                {authUser?.circles?.length || 0}
              </span>
              Circles
            </h3>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserInfo;
