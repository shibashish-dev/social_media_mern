import Post from "../models/Post.js";
import { validationResult } from "express-validator";
import { Storage } from "../services/storage.service.js";
import User from "../models/User.js";
// export const getPosts = async (req, res) => {
//   try {
//     const allowedIds = [req.user._id, ...req.user.circles];
//     const posts = await Post.find({ author: { $in: allowedIds } }).populate(
//       "author"
//     );
//     res.json(posts);
//   } catch (error) {
//     console.error("Error fetching posts:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

export const getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const allowedIds = [req.user._id, ...req.user.circles];
    const posts = await Post.find({ author: { $in: allowedIds } })
      .populate("author")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const totalPosts = await Post.countDocuments({
      author: { $in: allowedIds },
    });
    const hasMore = page * limit < totalPosts;

    res.json({
      posts,
      hasMore,
    });
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const createPost = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { title, content } = req.body;

    const author = req.user._id;

    const media = req.files
      ? req.files.map((file) => {
          const fileInfo = Storage(file, "medias");
          return {
            url: fileInfo.url,
            type: file.mimetype.startsWith("image") ? "image" : "video",
          };
        })
      : [];

    const newPost = new Post({
      title,
      content,
      author,
      media,
    });

    const user = await User.findByIdAndUpdate(
      author,
      { $push: { posts: newPost._id } },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await user.save();
    await newPost.save();
    res.status(201).json(newPost);
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, media } = req.body;

    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { title, content, media },
      { new: true }
    );

    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedPost = await Post.findByIdAndDelete(id);

    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getUserPosts = async (req, res) => {
  try {
    const { id } = req.params;

    const userPosts = await Post.find({ author: id }).populate("author");

    if (!userPosts.length) {
      return res.status(404).json({ message: "No posts found for this user" });
    }

    res.json(userPosts);
  } catch (error) {
    console.error("Error fetching user posts:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const likePost = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const post = await Post.findById(id).populate("author");
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    const hasLiked = post.likes.some(
      (like) => like.toString() === userId.toString()
    );
    if (hasLiked) {
      // User already liked the post, remove like
      post.likes = post.likes.filter(
        (like) => like.toString() !== userId.toString()
      );
    } else {
      // User hasn't liked the post, add like
      post.likes.push(userId);
    }
    await post.save();
    res.json({ message: "Post liked/unliked successfully", post });
  } catch (error) {
    console.error("Error liking/unliking post:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const commentOnPost = async (req, res) => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const userId = req.user._id;

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.comments.push({
      content,
      author: userId,
      createdAt: new Date(),
    });

    await post.save();
    res.status(201).json({ message: "Comment added successfully", post });
  } catch (error) {
    console.error("Error commenting on post:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getPostById = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await Post.findById(id).populate("author");

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch (error) {
    console.error("Error fetching post by ID:", error);
    res.status(500).json({ message: "Server error" });
  }
};
