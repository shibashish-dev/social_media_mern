import User from "../models/User.js";
import Circle from "../models/Circle.js";

export const addToCircle = async (req, res) => {
  const { id: receiverId } = req.params;
  const senderId = req.user.id;

  try {
    // Check if the receiver exists
    const receiver = await User.findById(receiverId);
    if (!receiver) {
      return res.status(404).json({ message: "Receiver not found" });
    }
    // Check if the sender is trying to add themselves
    if (senderId.toString() === receiverId.toString()) {
      return res
        .status(400)
        .json({ message: "You cannot add yourself to your circle" });
    }
    // Check if the circle already exists
    const existingCircle = await Circle.findOne({
      sender: senderId,
      receiver: receiverId,
    });
    if (existingCircle) {
      return res.status(400).json({ message: "Circle already exists" });
    }
    // Create a new circle
    const newCircle = new Circle({
      sender: senderId,
      receiver: receiverId,
    });
    await newCircle.save();

    res
      .status(201)
      .json({ message: "Circle added successfully", circle: newCircle });
  } catch (error) {
    console.error("Error adding to circle:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const joinCircle = async (req, res) => {
  const { id: circleId } = req.params;
  const userId = req.user._id;

  try {
    // Find the circle
    const circle = await Circle.findById(circleId);
    if (!circle) {
      return res.status(404).json({ message: "Circle not found" });
    }
    // Check if the user is already in the circle
    if (circle.receiver.toString() !== userId.toString()) {
      return res
        .status(400)
        .json({ message: "You are not authorized to accept this request" });
    }
    // Update the circle status to accepted
    circle.status = "accepted";
    await circle.save();

    await User.findByIdAndUpdate(circle.sender, {
      $addToSet: { circles: circle.receiver }, // Add circle to sender's circles
    });
    await User.findByIdAndUpdate(userId, {
      $addToSet: { circles: circle.sender }, // Add circle to receiver's circles
    });

    res.status(200).json({ message: "Joined circle successfully", circle });
  } catch (error) {
    console.error("Error joining circle:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const leaveCircle = async (req, res) => {
  const { id: circleId } = req.params;
  const userId = req.user._id;

  try {
    // Find the circle
    const circle = await Circle.findById(circleId);
    if (!circle) {
      return res.status(404).json({ message: "Circle not found" });
    }
    // Check if the user is part of the circle
    if (circle.receiver.toString() !== userId.toString()) {
      return res.status(400).json({ message: "You are not in this circle" });
    }
    // Remove the user from the circle
    await Circle.deleteOne({ _id: circleId });

    // Remove the circle from both sender's and receiver's circles
    await User.findByIdAndUpdate(circle.sender, {
      $pull: { circles: circle.receiver }, // Remove circle from sender's circles
    });
    await User.findByIdAndUpdate(userId, {
      $pull: { circles: circle.sender }, // Remove circle from receiver's circles
    });

    res.status(200).json({ message: "Left circle successfully" });
  } catch (error) {
    console.error("Error leaving circle:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUserCircle = async (req, res) => {
  const userId = req.user._id;

  try {
    // Find all circles where the user is either sender or receiver
    const user = await User.findById(userId).populate("circles");
    res.status(200).json(user.circles);
  } catch (error) {
    console.error("Error fetching circles:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getCircleDetails = async (req, res) => {
  try {
    // Find the circle by ID and populate sender and receiver details
    const acceptedCircle = await Circle.find({
      sender: req.user._id,
      status: "accepted",
    }).populate("receiver");

    const incomingCircle = await Circle.find({
      receiver: req.user._id,
      status: "pending",
    }).populate("sender");

    res.status(200).json({ acceptedCircle, incomingCircle });
  } catch (error) {
    console.error("Error fetching circle details:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getOutgoingCircleReq = async (req, res) => {
  const userId = req.user._id;

  try {
    // Find all circles where the user is the sender and the status is pending
    const outgoingRequests = await Circle.find({
      sender: userId,
      status: "pending",
    }).populate("receiver");

    res.status(200).json(outgoingRequests);
  } catch (error) {
    console.error("Error fetching outgoing friend requests:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const declineCircle = async (req, res) => {
  const { id: circleId } = req.params;
  const userId = req.user._id;

  try {
    
    // Find the circle
    const circle = await Circle.findById(circleId);
    
    if (!circle) {
      return res.status(404).json({ message: "Circle not found" });
    }
    
    // Check if the user is the receiver of the circle request
    if (circle.receiver.toString() !== userId.toString()) {
      return res.status(400).json({ message: "You cannot decline this request" });
    }

    // Remove the circle request
    await Circle.deleteOne({ _id: circleId });
    res.status(200).json({ message: "Circle request declined successfully" });
  } catch (error) {
    console.error("Error declining circle request:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
