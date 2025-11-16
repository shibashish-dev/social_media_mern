import User from "../models/User.js";
import Circle from "../models/Circle.js";
import { Storage } from "../services/storage.service.js";
import { validationResult } from "express-validator";
import { upsertStreamUser } from "../lib/stream.js";

export const getUsers = async (req, res) => {
  const userId = req.user._id;

  try {
    // Step 1: Find accepted circle connections for current user
    const acceptedCircles = await Circle.find({
      $or: [{ sender: userId }, { receiver: userId }],
      status: "accepted",
    });

    // Step 2: Extract userIds to exclude
    const connectedUserIds = new Set();
    acceptedCircles.forEach((circle) => {
      if (circle.sender.toString() !== userId.toString()) {
        connectedUserIds.add(circle.sender.toString());
      }
      if (circle.receiver.toString() !== userId.toString()) {
        connectedUserIds.add(circle.receiver.toString());
      }
    });

    // Step 3: Fetch users excluding self and accepted circle members
    const users = await User.find({
      _id: {
        $nin: [...connectedUserIds, userId], // exclude both
      },
    }).select("-password");

    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const userId = req.user._id;

  try {
    const updateData = {};

    // Add fields from body if provided
    const allowedFields = ["name", "bio", "dateOfBirth", "location", "gender"];
    allowedFields.forEach((field) => {
      if (req.body[field]) {
        updateData[field] = req.body[field];
      }
    });

    // If profile image file is uploaded
    if (req.file) {
      const { url } = Storage(req.file, "profiles" || "default");
      updateData.profile = url;
    }

    // If no valid data to update
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ message: "No valid data provided" });
    }

    // Update user
    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    try {
      await upsertStreamUser({
        id: updatedUser._id.toString(),
        name: updatedUser.name,
        image: updatedUser.profile || "",
      });
      console.log(`Stream user created for ${updatedUser.name}`);
    } catch (error) {
      console.log("Error creating Stream user:", error);
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const uploadCover = async (req, res) => {
  try {
    const userId = req.user._id;

    // Validate if file is provided
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // Upload cover image
    const { url } = Storage(req.file, "covers" || "default");

    // Update user's cover image
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { coverPic: url },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error uploading cover image:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUserById = async (req, res) => {
  const userId = req.params.id;

  try {
    const user = await User.findById(userId)
      .select("-password")
      .populate({
        path: "circles",
        select: "-password", // Exclude password if circles reference other users
      })
      .populate({
        path: "posts",
        options: { sort: { createdAt: -1 } }, // Optional: sort posts by creation date
      });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getQueryUsers = async (req, res) => {
  console.log("Query Params:", req);
  const { search } = req.query || "";
  console.log("Search Query:", search);
  try {
    const users = await User.find({
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ],
    })
      .select("-password")
      .limit(10);
      
    if (users.length === 0) {
      return res.status(404).json({ message: "No users found" });
    }
    // Optionally, you can sort users by name or any other criteria
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
