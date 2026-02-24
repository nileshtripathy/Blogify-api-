import { successResponse } from "../utils/apiResponse.js";

export const getAllUsers = (req, res) => {
  return successResponse(res, 200, "Users fetched successfully", []);
};

export const getUserById = (req, res) => {
  const { id } = req.params;
  return successResponse(res, 200, "User fetched successfully", { id });
};

export const createUser = (req, res) => {
  const { name, email } = req.body;
  return successResponse(res, 201, "User created successfully", {
    name,
    email,
  });
};