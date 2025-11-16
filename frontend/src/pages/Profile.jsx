import React from "react";
import { useParams } from "react-router";
import useUser from "../hooks/useUser";
import Activity from "../components/User/Profile/Activity";
import Post from "../components/User/Profile/Post";
import UserInfo from "../components/User/Profile/UserInfo";

const Profile = () => {
  const { id } = useParams();
  const { isLoading, user } = useUser(id);

  return (
    <div className="w-full bg-base-200 min-h-[calc(100vh-64px)] overflow-x-hidden">
      {/* Banner */}
      <div
        className={"w-full h-60 md:h-72 relative bg-cover bg-center"}
        style={{
          backgroundImage: `url(${
            user?.coverPic || "https://picsum.photos/600/400?random=1"
          })`,
        }}
      ></div>

      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-6 -mt-24">
          {/* Main Content */}
          <div className="flex-1">
            {/* User Info Card */}
            <div className="mb-6">
              <UserInfo user={user} isLoading={isLoading} />
            </div>

            {/* Posts Section */}
            <Post posts={user?.posts} isLoading={isLoading} user={user}/>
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
