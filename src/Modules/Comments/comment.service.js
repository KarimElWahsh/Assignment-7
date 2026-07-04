import { Comment } from "../../DB/Models/comment.model.js";
import { Post } from "../../DB/Models/post.model.js";
import { User } from "../../DB/Models/user.model.js";
import { Op } from "sequelize";

export const createComments = async (req, res) => {
  try {
    const comments = await Comment.bulkCreate(req.body.comments);

    return res.status(201).json({
      message: "Comments created successfully",
      comments,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const updateComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { UserId, content } = req.body;
    const comment = await Comment.findOne({
      where: { id },
    });
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }
    if (comment.UserId != UserId) {
      return res
        .status(400)
        .json({ message: "You are not Authorized to update" });
    }
    await comment.update({ content });
    return res.status(200).json({
      message: "Comment updated successfully",
      comment,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const findOrCreateComment = async (req, res) => {
  try {
    const { PostId, UserId, content } = req.body;

    const [comment, created] = await Comment.findOrCreate({
      where: { PostId, UserId, content },
      defaults: { PostId, UserId, content },
    });

    if (created) {
      return res.status(201).json({
        message: "Comment created successfully",
        comment,
      });
    }
    return res.status(200).json({
      message: "Comment found successfully",
      comment,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const searchComments = async (req, res) => {
  try {
    const { word } = req.query;

    const result = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`,
        },
      },
    });
    if (result.count === 0) {
      return res.status(404).json({
        message: "no comments found.",
      });
    }
    return res.status(200).json({
      count: result.count,
      comments: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const getNewestComments = async (req, res) => {
  try {
    const { PostId } = req.params;
    const comments = await Comment.findAll({
      where: {
        PostId,
      },
      attributes: ["id", "content", "createdAt"],
      limit: 3,
    });
    if (comments.length == 0) {
      return res.status(404).json({ message: "No Comments Found" });
    }
    return res.status(200).json(comments);
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const getComment = async (req, res) => {
  try {
    const { id } = req.params;
    const comment = await Comment.findByPk(id, {
      attributes: ["id", "content"],
      include: [
        {
          model: User,
          attributes: ["id", "name", "email"],
        },
        {
          model: Post,
          attributes: ["id", "title", "content"],
        },
      ],
    });
    if (!comment) {
      return res.status(404).json({ message: "Comment Not Found" });
    }
    return res.status(200).json(comment);
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
