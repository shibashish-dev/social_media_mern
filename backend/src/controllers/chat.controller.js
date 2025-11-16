import { generateStreamToken } from "../lib/stream";

export const getStreamToken = async (req, res) => {
  const userId = req.user._id;

  try {
    // Generate a stream token for the user
    const token = generateStreamToken(userId);

    res.status(200).json({ token });
  } catch (error) {
    console.error("Error generating stream token:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
