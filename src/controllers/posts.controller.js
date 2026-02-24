import { successResponse } from "../utils/apiResponse.js";

export const getAllPosts = (req, res) => {
  return successResponse(res, 200, "Posts fetched successfully", []);
};

export const getPostById = (req, res) => {
  const { id } = req.params;
  return successResponse(res, 200, "Post fetched successfully", { id });
};

export const createPost = (req, res) => {
  const { title, content } = req.body;
  return successResponse(res, 201, "Post created successfully", {
    title,
    content,
  });
};