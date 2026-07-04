import { sequelize } from "../connection.js";
import { DataTypes, Model } from "sequelize";
import { User } from "./user.model.js";

export class Post extends Model {}

Post.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    freezeTableName: true,
    sequelize,
    paranoid: true,
  },
);

User.hasMany(Post);
Post.belongsTo(User);
