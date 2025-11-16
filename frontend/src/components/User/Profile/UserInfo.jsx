import React from "react";
import { FaMapPin } from "react-icons/fa";
import { LiaBirthdayCakeSolid } from "react-icons/lia";

import Loader from "../../Loader";
import { MdVerified } from "react-icons/md";
import useAuth from "../../../hooks/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sendCircleRequest } from "../../../lib/api";
const UserInfo = ({ user, isLoading }) => {
  const { authUser } = useAuth();
  const queryClient = useQueryClient();
  const { mutate: sendRequestMutation, isPending } = useMutation({
    mutationFn: sendCircleRequest,
    onSuccess: (data, userId) => {
      queryClient.invalidateQueries({ queryKey: ["getOutgoingCircleReq"] });
      queryClient.invalidateQueries({ queryKey: ["user"] });
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success("Circle request sent !");
    },
    onError: (error, userId) => {
      toast.error(
        error?.response?.data?.message || "Failed to send circle request"
      );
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
                src={user?.profile || "https://i.pravatar.cc/150?img=32"}
                alt={user?.name || "Profile Image"}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* User Details and Circles - Flex Layout */}
        <div className="flex justify-between">
          {/* Left Side - User Info */}
          <div className="ml-32 w-full">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-2xl font-bold">
                {user?.name || "Loading..."}
              </h2>
              <span className="text-primary text-sm bg-primary/10 px-2 py-1 rounded-full">
                @{user?.name.split(" ").join("").toLowerCase() || "user"}
              </span>{" "}
              <span>
                {user?.isAdmin ? (
                  <span className="text-sm text-gray-600">
                    <MdVerified />
                  </span>
                ) : (
                  ""
                )}
              </span>
            </div>

            <div className="flex flex-col gap-3 mb-4 w-full">
              <div className="group w-full">
                <div className="flex items-start justify-between w-full gap-2">
                  <p className="text-sm text-gray-600 flex-1 whitespace-pre-wrap">
                    {user?.bio || "No bio available."}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-gray-600">
                <FaMapPin className="text-primary" />
                {user?.location?.length > 0 ? (
                  user?.location.map((location, index) => (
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
                {user?.dateOfBirth ? (
                  <p className="text-sm">
                    {new Date(user.dateOfBirth).toLocaleDateString()}
                  </p>
                ) : (
                  <p className="text-sm">Date of birth not specified.</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Circles */}
          <div className="flex flex-col gap-4 items-center justify-center p-4 rounded-xl w-60">
            {authUser?.circles &&
              user?._id &&
              !authUser.circles.some((circle) => circle._id === user._id) && (
                <button
                  className="btn btn-primary"
                  onClick={() => sendRequestMutation(user._id)}
                >
                  Invite +
                </button>
              )}
            <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
              <span className="badge badge-primary">
                {user?.circles?.length || 0}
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
