import { sequelize } from "../connection.js";
import { DataTypes } from "sequelize";

export const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      get() {
        return this.getDataValue("name");
      },
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        checkPasswordLength(value) {
          if (value.length < 6) {
            throw new Error("Password must be at least 6 characters long");
          }
        },
      },
    },
    role: {
      type: DataTypes.ENUM,
      values: ["user", "admin"],
      allowNull: false,
      defaultValue: "user",
    },
  },
  { timestamps: true, freezeTableName: true },
);

User.beforeCreate((user) => {
  if (!user.role) {
    user.role = "user";
  }
});

const checkNameLength = (user) => {
  if (user.name.length < 3) {
    throw new Error("Name must be at least 3 characters long");
  }
};

User.beforeCreate((user) => {
  checkNameLength(user);
});
