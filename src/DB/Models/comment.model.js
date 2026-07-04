import { sequelize } from "../connection.js";
import { DataTypes, Model } from "sequelize";
import { User } from "./user.model.js";
import { Post } from "./post.model.js";

export class Comment extends Model {}

Comment.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    content: {
      type: DataTypes.STRING,
    },
  },
  { timestamps: true, freezeTableName: true, sequelize },
);

User.hasMany(Comment);
Comment.belongsTo(User);
Post.hasMany(Comment);
Comment.belongsTo(Post);
