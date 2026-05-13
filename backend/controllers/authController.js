import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const getJwtSecret = () => process.env.JWT_SECRET || "SECRET_KEY";
const ADMIN_EMAIL = "raghavimanyam@gmail.com";
const ADMIN_PASSWORD = "Hello123@";

const buildAuthResponse = (user) => {
  const safeUser = {
    _id: user._id,
    email: user.email,
    role: user.role,
  };
  const token = jwt.sign({ id: user._id, role: user.role }, getJwtSecret(), {
    expiresIn: "1d",
  });

  return { token, user: safeUser };
};

export const registerUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password are required" });
    }

    const normalizedEmail = email.toLowerCase().trim();
    if (
      normalizedEmail === ADMIN_EMAIL &&
      password !== ADMIN_PASSWORD
    ) {
      return res.status(403).json({
        msg: "This admin email is restricted to the configured password only",
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ msg: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      email: normalizedEmail,
      password: hashedPassword,
      role: normalizedEmail === ADMIN_EMAIL ? "admin" : "user",
    });

    return res.status(201).json(buildAuthResponse(user));
  } catch (err) {
    return res.status(500).json({ msg: "Registration failed" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password are required" });
    }

    const normalizedEmail = email.toLowerCase().trim();
    if (
      normalizedEmail === ADMIN_EMAIL &&
      password !== ADMIN_PASSWORD
    ) {
      return res.status(403).json({
        msg: "Invalid admin credentials",
      });
    }

    const user = await User.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(400).json({ msg: "Invalid email or password" });
    }

    let isMatch = await bcrypt.compare(password, user.password);
    if (normalizedEmail === ADMIN_EMAIL && password === ADMIN_PASSWORD && !isMatch) {
      user.password = await bcrypt.hash(ADMIN_PASSWORD, 10);
      isMatch = true;
    }
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid email or password" });
    }

    if (normalizedEmail === ADMIN_EMAIL && user.role !== "admin") {
      user.role = "admin";
      await user.save();
    }

    return res.json(buildAuthResponse(user));
  } catch (err) {
    return res.status(500).json({ msg: "Login failed" });
  }
};