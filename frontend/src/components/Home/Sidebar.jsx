import { Link } from "react-router";
import useAuth from "../../hooks/useAuth";
import useCircleRequest from "../../hooks/useCircleRequest";
import useCircle from "../../hooks/useCircle";
import { truncateByWords } from "../../lib/utils";

const Sidebar = () => {
  const { authUser } = useAuth();
  const { circles, loadingCircles } = useCircle();

  return (
    <div className="w-1/4 p-4 h-full flex flex-col space-y-4">
      {/* Profile Section - 50% height */}
      <div className="card bg-base-200 shadow-xl flex-1 overflow-y-auto">
        <div className="card-body flex flex-col items-center">
          <div className="avatar">
            <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <img src={authUser?.profile} alt={authUser?.name || "Profile"} />
            </div>
          </div>
          <div className="text-center mt-4">
            <h2 className="text-xl font-bold">{authUser?.name}</h2>
            <p className="text-sm text-gray-400">
              @{authUser?.name.toLowerCase().replace(/\s+/g, "")}
            </p>
            <p className="mt-2">
              {authUser?.bio 
                ? truncateByWords(authUser.bio)

                : "This user has not set a bio yet."}
            </p>
            <div className="flex justify-center space-x-4 mt-4">
              <div>
                <p className="text-bold text-gray-400">Circles</p>
                <p className="font-sm">{authUser?.circles.length}</p>
              </div>
            </div>
            <Link to={'profile'} className="btn btn-primary mt-4">My Profile</Link>
          </div>
        </div>
      </div>

      {/* Your Circles Section - 50% height */}
      <div className="card bg-base-200 shadow-xl flex-1 overflow-y-auto">
        <div className="card-body">
          <h3 className="text-lg font-bold">Your Circles</h3>
          <ul className="space-y-2">
            {loadingCircles ? <p>Loading...</p> : circles.map((circle) => (
              <li key={circle._id} className="flex items-center space-x-2">
                <img
                  src={circle.profile}
                  alt={circle.name}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p>{circle.name}</p>
                  <p className="text-sm text-gray-400">
                    {circle.bio 
                      ? truncateByWords(circle?.bio)
                      : "No bio available"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
