import React, { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";

import { IoMdPersonAdd } from "react-icons/io";
import { FaRegCheckCircle } from "react-icons/fa";

import Loader from "../Loader";

import useAuth from "../../hooks/useAuth";
import useCircle from "../../hooks/useCircle";
import useUsers from "../../hooks/useUsers";
import {
  declineCircle,
  getCircleRequests,
  getOutgoingCircleReq,
  joinCircle,
  sendCircleRequest,
} from "../../lib/api";
import useCircleRequest from "../../hooks/useCircleRequest";
import { truncateByWords } from "../../lib/utils";
import toast from "react-hot-toast";

const Circle = () => {
  const queryClient = useQueryClient();
  const { isLoading: usersLoading, users } = useUsers();
  const [outgoingCircleReqsIds, setOutgoingCircleReqsIds] = useState(new Set());
  const [invitedUserIds, setInvitedUserIds] = useState(new Set());
  const { circleRequests, isLoading, refetchCircleRequests } =
    useCircleRequest();
  const { data: outgoingCircleReqs } = useQuery({
    queryKey: ["getOutgoingCircleReq"],
    queryFn: getOutgoingCircleReq,
    refetchInterval: 10000,
    refetchIntervalInBackground: true,
  });

  const { mutate: sendRequestMutation, isPending } = useMutation({
    mutationFn: sendCircleRequest,
    onSuccess: (data, userId) => {
      queryClient.invalidateQueries({ queryKey: ["getOutgoingCircleReq"] })
      toast.success("Circle request sent !");
    },
    onError: (error, userId) => { 
      toast.error(error?.response?.data?.message || "Failed to send circle request"); 
    }
  });

  const { mutate: declineRequestMutation, isPending: declineIsPending } =
    useMutation({
      mutationFn: declineCircle,
      onSuccess: (data, userId) => {
        queryClient.invalidateQueries({ queryKey: ["circleRequests"] });
        queryClient.invalidateQueries({ queryKey: ["users"] });
        queryClient.invalidateQueries({ queryKey: ["getOutgoingCircleReq"] });
        refetchCircleRequests();
        toast.success("Circle request declined !");
      },
      onError: (error) => toast.error(error?.response?.data?.message || "Faild to decline circle request")
    });

  const { mutate: joinCircleMutation, isPending: joinIsPending } = useMutation({
    mutationFn: joinCircle,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["circleRequests"] });
      queryClient.invalidateQueries({ queryKey: ["circles"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Joined the circle !")
    },
    onError: () => toast.error("Failed to join the circle !")
  });

  const handleInvite = (userId) => {
    setInvitedUserIds((prev) => new Set(prev).add(userId));
    sendRequestMutation(userId, {
      onError: () => {
        setInvitedUserIds((prev) => {
          const updated = new Set(prev);
          updated.delete(userId);
          return updated;
        });
      },
    });
  };

  useEffect(() => {
    const outgoingIds = new Set();
    if (outgoingCircleReqs && outgoingCircleReqs.length > 0) {
      outgoingCircleReqs.forEach((req) => {
        outgoingIds.add(req.receiver._id);
      });
      setOutgoingCircleReqsIds(outgoingIds);
    }
  }, [outgoingCircleReqs]);

  const incomingRequests = circleRequests?.incomingCircle || [];
  const acceptedRequests = circleRequests?.acceptedCircle || [];

  return (
    <div className="w-1/4 h-full p-4 flex flex-col space-y-4">
      {/* Friend Requests */}
      <div className="card bg-base-200 shadow-xl flex-1 flex flex-col overflow-hidden">
        <div className="card-body p-4 flex flex-col overflow-hidden">
          <h3 className="text-lg font-bold mb-2">Circle Invitations</h3>
          <div className="overflow-y-auto pr-2 flex-1">
            <ul className="space-y-4">
              {incomingRequests.length > 0 ? (
                incomingRequests.map((req, index) => (
                  <li key={index} className="flex items-center space-x-4">
                    <div className="avatar">
                      <div className="w-12 rounded-full">
                        <img
                          src={
                            req.sender.profile ||
                            `https://picsum.photos/50/50?random=${index}`
                          }
                          alt="User"
                        />
                      </div>
                    </div>
                    <div className="flex-1">
                      <p>{req.sender.name} sent you a invitation.</p>
                      <p className="text-sm text-gray-400">
                        {" "}
                        {formatDistanceToNow(new Date(req?.createdAt), {
                          addSuffix: true,
                        })}{" "}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        className="btn btn-sm btn-outline btn-error"
                        onClick={() => declineRequestMutation(req._id)}
                        disabled={declineIsPending}
                      >
                        Decline
                      </button>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => joinCircleMutation(req._id)}
                        disabled={joinIsPending}
                      >
                        Join
                      </button>
                    </div>
                  </li>
                ))
              ) : (
                <p className="text-center text-lg font-bold text-gray-500">
                  No circle requests.
                </p>
              )}
            </ul>
          </div>
        </div>
      </div>

      {/* Users */}
      <div className="card bg-base-200 shadow-xl flex-1 flex flex-col overflow-hidden">
        <div className="card-body p-4 flex flex-col overflow-hidden">
          <h3 className="text-lg font-bold mb-2">Users</h3>
          <div className="overflow-y-auto pr-2 flex-1">
            <ul className="space-y-4">
              {usersLoading ? (
                <Loader />
              ) : users.length > 0 ? (
                users?.map((user, index) => {
                  const hasRequestBeenSent =
                    outgoingCircleReqsIds.has(user._id) ||
                    invitedUserIds.has(user._id);

                  return (
                    <li key={index} className="flex items-center space-x-4">
                      <div className="avatar">
                        <div className="w-12 rounded-full">
                          <img
                            src={
                              user?.profile ||
                              `https://picsum.photos/50/50?random=${index}`
                            }
                            alt={user?.name || "User"}
                          />
                        </div>
                      </div>
                      <div className="flex-1">
                        <p>{user?.name}</p>
                        <p className="text-sm text-gray-400">
                          {truncateByWords(user?.bio) || "No bio available."}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        {/* <button className="btn btn-sm btn-primary">
                          Invite
                        </button> */}

                        <button
                          className={`btn btn-sm mt-2 ${
                            hasRequestBeenSent ? "btn-disabled" : "btn-primary"
                          } `}
                          onClick={() => handleInvite(user._id)}
                          disabled={hasRequestBeenSent || isPending}
                        >
                          {hasRequestBeenSent ? (
                            <>
                              <FaRegCheckCircle className="size-4 mr-2" />
                              Invited
                            </>
                          ) : (
                            <>
                              <IoMdPersonAdd className="size-4 mr-2" />
                              Invite
                            </>
                          )}
                        </button>
                      </div>
                    </li>
                  );
                })
              ) : (
                <p className="text-center text-lg font-bold text-gray-500">
                  No users found.
                </p>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Circle;
