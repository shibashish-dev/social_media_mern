import React, { useRef, useState } from "react";
import { FaImage, FaVideo } from "react-icons/fa";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useAuth from "../../hooks/useAuth";
import { createPost } from "../../lib/api";
import toast from "react-hot-toast";

const CreatePost = () => {
  const { authUser } = useAuth();
  const imageInputRef = useRef(null);
  const videoInputRef = useRef(null);
  const [media, setMedia] = useState([]); // Array to store multiple media { type: "image" | "video", file: File }
  const [content, setContent] = useState(""); // State for post content
  const [title, setTitle] = useState(""); // State for post title
  const queryClient = useQueryClient();

  // Tanstack Query mutation for creating a post
  const {
    mutate: createPostMutation,
    isPending: createPostPending,
    error: createPostError,
  } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      // Invalidate posts query to refresh the feed
      queryClient.invalidateQueries(["posts"]);
      // Reset form and close modal
      setMedia([]);
      setContent("");
      setTitle("");
      document.getElementById("post_modal").close();
      toast.success("Post created successfully!");
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "Failed to create post");
    },
  });

  const handleMediaSelect = (type) => {
    if (type === "image") imageInputRef.current.click();
    else videoInputRef.current.click();
  };

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files); // Convert FileList to array
    if (files.length > 0) {
      const newMedia = files.map((file) => ({ type, file }));
      setMedia((prev) => [...prev, ...newMedia]); // Append new media to existing
      document.getElementById("post_modal").showModal();
    }
  };

  const removeMedia = (index) => {
    setMedia((prev) => prev.filter((_, i) => i !== index)); // Remove media at index
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Create FormData for submission
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    media.forEach((item) => {
      formData.append("media", item.file); // Append each media file
    });

    // Trigger the mutation
    createPostMutation(formData);
  };

  return (
    <>
      {/* Trigger card */}
      <div className="card bg-base-200 shadow-xl mb-4">
        <div className="card-body">
          <div className="flex items-center gap-4">
            <div className="avatar">
              <div className="w-12 rounded-full">
                <img
                  src={authUser?.profile || "https://picsum.photos/50/50"}
                  alt={authUser?.name || "Your profile"}
                />
              </div>
            </div>
            <button
              onClick={() => document.getElementById("post_modal").showModal()}
              className="input input-bordered w-full flex items-center text-left text-gray-400"
            >
              What's on your mind?
            </button>
            {/* Media Buttons */}
            <button
              onClick={() => handleMediaSelect("image")}
              className="btn btn-ghost"
            >
              <FaImage className="h-5 w-5" />
            </button>
            <button
              onClick={() => handleMediaSelect("video")}
              className="btn btn-ghost"
            >
              <FaVideo className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Hidden file inputs */}
      <input
        type="file"
        accept="image/*"
        multiple // Allow multiple image selection
        ref={imageInputRef}
        onChange={(e) => handleFileChange(e, "image")}
        className="hidden"
      />
      <input
        type="file"
        accept="video/*"
        multiple // Allow multiple video selection
        ref={videoInputRef}
        onChange={(e) => handleFileChange(e, "video")}
        className="hidden"
      />

      {/* Post creation modal */}
      <dialog id="post_modal" className="modal">
        <div className="modal-box max-w-2xl">
          <h3 className="font-bold text-lg mb-4">What's on your mind ?</h3>
          <form onSubmit={handleSubmit}>
            <div className="flex items-start gap-4">
              <div className="avatar">
                <div className="w-12 rounded-full">
                  <img
                    src={authUser?.profile || "https://picsum.photos/50/50"}
                    alt={authUser?.name || "Your profile"}
                  />
                </div>
              </div>
              <div className="w-full">
                {createPostError?.response?.data?.errors.length > 0 &&
                  createPostError?.response?.data?.errors.map((error) => (
                    <div
                      role="alert"
                      className="alert alert-error my-4"
                      key={error}
                    >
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
                <input
                  type="text"
                  placeholder="Title"
                  className="input w-full mb-3"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                  className="textarea textarea-bordered w-full h-32"
                  placeholder="Tell your friends about your thoughts"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                ></textarea>

                {/* Preview */}
                {media.length > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    {media.map((item, index) => (
                      <div key={index} className="relative">
                        {item.type === "image" && (
                          <img
                            src={URL.createObjectURL(item.file)}
                            alt={`Preview ${index}`}
                            className="max-h-64 rounded-lg object-cover w-full"
                          />
                        )}
                        {item.type === "video" && (
                          <video
                            controls
                            src={URL.createObjectURL(item.file)}
                            className="max-h-64 rounded-lg w-full"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => removeMedia(index)}
                          className="absolute top-2 right-2 btn btn-circle btn-sm btn-error"
                        >
                          X
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex justify-between mt-4">
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => handleMediaSelect("image")}
                      className="btn btn-ghost"
                    >
                      <FaImage className="h-5 w-5" />
                      <span>Image</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMediaSelect("video")}
                      className="btn btn-ghost"
                    >
                      <FaVideo className="h-5 w-5" />
                      <span>Video</span>
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={createPostPending}
                  >
                    {createPostPending ? "Posting..." : "Post"}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button
            onClick={() => {
              setMedia([]);
              setContent("");
            }}
          >
            close
          </button>
        </form>
      </dialog>
    </>
  );
};

export default CreatePost;
