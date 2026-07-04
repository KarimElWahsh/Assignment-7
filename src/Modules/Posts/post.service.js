import { Post } from "../../DB/Models/post.model.js";
import { User } from "../../DB/Models/user.model.js";
import { Comment } from "../../DB/Models/comment.model.js";
import { fn, col } from "sequelize";

//Create new Post (using new instance and save) (Get the post data from the body).
export const createPost = async (req, res) => {
  try {
    const { title, content, UserId } = req.body;
    const post = new Post({ title, content, UserId });
    await post.save();
    return res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server error", error });
  }
};

//Delete a post by its id (Ensure that only the owner of the post can perform this action)
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { UserId } = req.body;
    const post = await Post.findByPk(id);

    if (!post) {
      return res.status(404).json({ message: "Post Not Found!" });
    }
    if (post.UserId !== UserId) {
      return res
        .status(403)
        .json({ message: "You are not the owner of this post!" });
    }

    await post.destroy();
    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server error", error });
  }
};

//Retrieve all posts, including the details of the user who created each post and the associated comments.
// (Show only for the post the “id, title”, and for user “id, name”, and for the comments “id, content”)
export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: ["id", "title"],
      include: [
        {
          model: User,
          attributes: ["id", "name"],
        },
        {
          model: Comment,
          attributes: ["id", "content"],
        },
      ],
    });
    // console.log(posts);
    return res.status(200).json({ posts });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server error", error });
  }
};

//Retrieve all posts and count the number of comments associated with each post
export const getPostComments = async (req, res) => {
  try {
    const posts = await Post.findAll({
      attributes: [
        "id",
        "title",
        [fn("COUNT", col("Comments.id")), "commentsCount"],
      ],
      include: [
        {
          model: Comment,
          attributes: [],
        },
      ],
      group: ["Post.id"],
    });

    return res.status(200).json({ posts });
  } catch (error) {
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
