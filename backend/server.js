import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "./models/User.js";

const app = express();

app.use(cors());
app.use(express.json());

/* DATABASE */
mongoose
  .connect("mongodb://127.0.0.1:27017/cdf_system")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* HOME */
app.get("/", (req, res) => {
  res.send("CDF Backend Running Successfully");
});

/* REGISTER */
app.post("/api/auth/register", async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      fullname,
      email,
      password: hashedPassword,
    });

    await user.save();

    res.json({
      success: true,
      message: "Registration Successful",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Registration Failed",
    });
  }
});

/* LOGIN */
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "User Not Found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Wrong Password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      "secretkey",
      {
        expiresIn: "7d",
      }
    );

    res.json({
      success: true,
      token,
      role: user.role,
      message: "Login Successful",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Login Failed",
    });
  }
});

/* FEEDBACK */
app.post("/api/feedback", async (req, res) => {
  try {
    console.log(req.body);

    res.json({
      success: true,
      message: "Feedback Submitted",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Feedback Failed",
    });
  }
});

/* PROJECT UPDATE */
app.put("/api/projects/:id", async (req, res) => {
  try {
    res.json({
      success: true,
      message: "Project Updated",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Project Update Failed",
    });
  }
});

/* SERVER */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});