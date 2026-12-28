import { fn, col } from "sequelize";
import { Post, User, Comment } from "../../DB/models/index.js";

export const createPost = async (req, res) => {
  const { title, content, userId } = req.body ?? {};
  const post = new Post({ title, content, userId });
  await post.save();
  res.status(201).json({ message: "Post created successfully." });
};

export const deletePost = async (req, res) => {
  const userId = Number(req.body?.userId);
  const post = await Post.findByPk(req.params.postId);
  if (!post) return res.status(404).json({ message: "Post not found." });
  if (post.userId !== userId)
    return res.status(403).json({ message: "You are not authorized to delete this post." });

  await post.destroy(); // soft delete (paranoid)
  res.json({ message: "Post deleted." });
};

export const getDetails = async (req, res) => {
  const posts = await Post.findAll({
    attributes: ["id", "title"],
    include: [
      { model: User, as: "user", attributes: ["id", "name"] },
      { model: Comment, as: "comments", attributes: ["id", "content"] },
    ],
  });
  res.json(posts);
};

export const getCommentCount = async (req, res) => {
  const posts = await Post.findAll({
    attributes: ["id", "title", [fn("COUNT", col("comments.id")), "commentCount"]],
    include: [{ model: Comment, as: "comments", attributes: [] }],
    group: ["Post.id"],
  });
  res.json(posts);
};
