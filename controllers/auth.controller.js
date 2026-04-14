import jwt from "jsonwebtoken";
import db from "../models/index.js";
import bcrypt from "bcryptjs";
import { validationResult } from "express-validator";

const { User } = db;

export const login = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }

  const { email, password } = req.body;
  const user = await User.findOne({
    where: {
      email: email,
    },
  });
  if (!user) {
    return res.status(400).json({
      message: "This email hasn't been registered yet!",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid password!",
    });
  }

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    process.env.JWT_SECRET_KEY,
    {
      expiresIn: "1Day",
    },
  );

  return res.status(200).json({
    message: "Successfully logged in",
    token: token,
  });
};

export const register = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }

  const { firstName, lastName, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const userRegistered = await User.findOne({
    where: {
      email: email,
    },
  });
  if (userRegistered) {
    return res.status(400).json({
      message: "User is already registered",
    });
  }

  await User.create({
    firstName: firstName,
    lastName: lastName,
    email: email,
    password: hashedPassword,
  });

  res.status(200).json({
    message: "Successfully registered",
  });
};
