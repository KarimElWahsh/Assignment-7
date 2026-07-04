import { User } from "../../DB/Models/user.model.js";
import { ValidationError } from "sequelize";

export const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = User.build({ name, email, password, role });
    await user.save();

    return res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    // console.error(error);
    if (error instanceof ValidationError) {
      return res
        .status(400)
        .json({ message: "Validation error", error: error.message });
    }
    return res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email, password } });

    if (!user) return res.status(404).json({ message: "User Not Found!" });

    return res.status(200).json({ message: "Login Successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server error", error });
  }
};

//Create or update based on PK and use skip validation option
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, password, role } = req.body;

    const user = await User.findByPk(id);

    if (!user) {
      return res.status(404).json({ message: "User Not Found!" });
    }

    await user.update({ name, email, password, role });

    return res.status(200).json({ message: "User updated successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server error", error });
  }
};

//Write an API endpoint to find a user by their email address
export const findByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "User Not Found!" });
    return res.status(200).json({ message: "User Found successfully", user });
  } catch (error) {
    if (error instanceof ValidationError) {
      return res
        .status(400)
        .json({ message: "Validation error", error: error.message });
    }
    return res.status(500).json({ message: "Internal Server error", error });
  }
};

//Retrieve a user by their PK, excluding the “role” field from the response.
export const getUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: { exclude: ["role"] },
    });

    if (!user) return res.status(404).json({ message: "User Not Found!" });
    return res.status(200).json({ message: "User Found successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server error", error });
  }
};
