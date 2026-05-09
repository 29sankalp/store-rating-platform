import bcrypt from "bcryptjs";
import prisma from "../config/prisma.js";
import { generateToken } from "../utils/jwt.js";
import {
  validateEmail,
  validatePassword,
  validateName,
} from "../utils/validation.js";


export const registerUser = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

    if (!validateEmail(email)) {
  return res.status(400).json({
    success: false,
    message: "Invalid email",
  });
}

if (!validatePassword(password)) {
  return res.status(400).json({
    success: false,
    message:
      "Password must contain uppercase, symbol and minimum 8 characters",
  });
}

if (!validateName(name)) {
  return res.status(400).json({
    success: false,
    message: "Name must be between 20 and 60 characters",
  });
}

    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        address,
      },
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

const token = generateToken(user);

res.status(200).json({
  success: true,
  message: "Login successful",
  token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  },
});

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updatePassword = async (req, res) => {
  try {

    const userId = req.user.id;

    const {
      oldPassword,
      newPassword
    } = req.body;

    if (!validatePassword(newPassword)) {

      return res.status(400).json({
        success: false,
        message:
          "Password must be 8-16 characters and include uppercase + special character",
      });

    }
    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(
      oldPassword,
      user.password
    );

    if (!isMatch) {

      return res.status(400).json({
        success: false,
        message: "Old password incorrect",
      });

    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        password: hashedPassword,
      },
    });

    res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

export const logoutUser = async (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};