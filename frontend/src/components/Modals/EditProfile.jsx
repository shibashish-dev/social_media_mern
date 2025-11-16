import React from "react";
import { useState } from "react";
import { updateUser } from "../../lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const EditProfile = ({ id, user }) => {
  const queryClient = useQueryClient();
  const [userData, setUserData] = useState({
    name: user.name || "",
    bio: user.bio || "",
    dateOfBirth: user.dateOfBirth?.substring(0, 10) || "",
    location: {
      state: user.location?.[0]?.state || "",
      city: user.location?.[0]?.city || "",
      country: user.location?.[0]?.country || "",
    },
    gender: user.gender || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (["state", "city", "country"].includes(name)) {
      setUserData((prev) => ({
        ...prev,
        location: {
          ...prev.location,
          [name]: value,
        },
      }));
    } else {
      setUserData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const {
    mutate: updateUserMutation,
    isPending: updateIsPending,
    error: updateError,
  } = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success("Profile updated successfully!");
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Failed to update profile");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUserMutation(userData);
  };

  return (
    <>
      <dialog id={id} className="modal">
        <div className="modal-box">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
          </form>
          <h3 className="font-bold text-lg">Hello! {user.name}</h3>

          {updateError?.response?.data?.errors.length > 0 &&
            updateError?.response?.data?.errors.map((error) => (
              <div role="alert" className="alert alert-error my-2" key={error}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 shrink-0 stroke-current"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>{error?.msg}</span>
              </div>
            ))}
          <div className="flex mt-2">
            <form onSubmit={handleSubmit} className="space-y-4">
              <fieldset className="fieldset">
                <legend className="fieldset-legend">Your name</legend>
                <input
                  type="text"
                  name="name"
                  className="input input-bordered w-full"
                  placeholder="Your name"
                  value={userData.name}
                  onChange={handleChange}
                />
              </fieldset>

              <fieldset className="fieldset">
                <div className="flex justify-between items-center">
                  <legend className="fieldset-legend">Your bio</legend>
                  <span>{userData.bio.length}/250</span>
                </div>
                <textarea
                  name="bio"
                  className="textarea textarea-bordered h-24 w-full"
                  placeholder="Tell something about yourself"
                  value={userData.bio}
                  onChange={handleChange}
                  maxLength={250}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Date of Birth</legend>
                <input
                  type="date"
                  name="dateOfBirth"
                  className="input input-bordered w-full"
                  value={userData.dateOfBirth}
                  onChange={handleChange}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Gender</legend>
                <select defaultValue="Pick a color" className="select w-full" onChange={handleChange} name="gender" value={userData.gender}>
                  <option disabled={true} value="">Select Your gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="others">Others</option>
                </select>
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Location</legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">City</legend>
                    <input
                      type="text"
                      name="city"
                      className="input input-bordered"
                      placeholder="City"
                      value={userData.location.city}
                      onChange={handleChange}
                    />
                  </fieldset>
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">State</legend>
                    <input
                      type="text"
                      name="state"
                      className="input input-bordered"
                      placeholder="State"
                      value={userData.location.state}
                      onChange={handleChange}
                    />
                  </fieldset>
                  <fieldset className="fieldset">
                    <legend className="fieldset-legend">Country</legend>
                    <input
                      type="text"
                      name="country"
                      className="input input-bordered"
                      placeholder="Country"
                      value={userData.location.country}
                      onChange={handleChange}
                    />
                  </fieldset>
                </div>
              </fieldset>

              <div className="text-right mt-4">
                <button
                  type="submit"
                  className={`btn btn-primary ${
                    updateIsPending ? "loading" : ""
                  }`}
                >
                  {updateIsPending ? "Updating..." : "Update Profile"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default EditProfile;
