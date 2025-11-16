import { axiosInstance } from "./axios";

export const signup = async (data) => {
  const response = await axiosInstance.post("/auth/register", data);
  return response.data;
};

export const getAuthUser = async () => {
  const response = await axiosInstance.get("/auth/user");
  return response.data;
};

export const logout = async () => {
  const response = await axiosInstance.post("/auth/logout");
  return response.data;
};

export const login = async (data) => {
  const response = await axiosInstance.post("/auth/login", data);
  return response.data;
};

export const getUserCircle = async () => {
  const response = await axiosInstance.get("/circle");
  return response.data;
};

export const getUsers = async () => {
  const response = await axiosInstance.get("/users");
  return response.data;
};

export async function sendCircleRequest(userId) {
  const response = await axiosInstance.post(`/circle/add/${userId}`);
  return response.data;
}

export async function getOutgoingCircleReq() {
  const response = await axiosInstance.get("/circle/outgoing-circle");
  return response.data;
}

export const getCircleRequests = async () => {
  const response = await axiosInstance.get("/circle/requests");
  return response.data;
};

export const declineCircle = async (circleId) => {
  const response = await axiosInstance.post(`/circle/decline/${circleId}`);
  return response.data;
};

export const joinCircle = async (circleId) => {
  const response = await axiosInstance.post(`/circle/join/${circleId}`);
  return response.data;
};

export const updateUser = async (data) => {
  const response = await axiosInstance.put("/users/update", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const uploadCoverPic = async (data) => {
  const response = await axiosInstance.post("/users/upload/cover", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const getPosts = async (page = 1) => {
  const response = await axiosInstance.get(`/posts?page=${page}`);
  return response.data;
};

export const createPost = async (data) => {
  const response = await axiosInstance.post("/posts/create", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const getUserPosts = async (userId) => {
  const response = await axiosInstance.get(`/posts/user/${userId}`);
  return response.data;
};

export const deletePost = async (postId) => {
  const response = await axiosInstance.delete(`/posts/${postId}`);
  return response.data;
};

export const likePost = async (postId) => {
  const response = await axiosInstance.post(`/posts/${postId}/like`);
  return response.data;
};

export const getUserById = async (userId) => {
  const response = await axiosInstance.get(`/users/${userId}`);
  return response.data;
};

export const getPostById = async (postId) => {
  const response = await axiosInstance.get(`/posts/${postId}`);
  return response.data;
};

export const getQueryUsers = async (search) => {
  const response = await axiosInstance.get(`/users/query?search=${search}`);
  return response.data;
};
