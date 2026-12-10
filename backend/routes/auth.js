const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const UserModel = require("../models/UserModel");
const { sendPasswordResetEmail } = require("../utils/mailer");

const isProduction = process.env.NODE_ENV === "production";
const authCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  maxAge: 3600000,
};

// Signup
router
  .post("/signup", async (req, res) => {
    try {
      const { email, password } = req.body;
      console.log("Received:", req.body);
      const existingUser = await UserModel.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }
      const hashedPassword = await bcrypt.hash(password, 10);

      const registeredUser = new UserModel({ email, password: hashedPassword });
      await registeredUser.save();

      res.status(201).json({ message: `User registered successfully` });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "User couldn't register successfully" });
    }
  })
  .post("/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      const loginUser = await UserModel.findOne({ email });
      if (!loginUser) {
        return res.status(400).json({ message: "Invalid email or password" });
      }

      const isMatch = await bcrypt.compare(password, loginUser.password);
      if (!isMatch) {
        return res.status(400).json({ message: "Invalid email or password" });
      }

      const token = jwt.sign(
        { id: loginUser._id, email: loginUser.email },
        process.env.JWT_SECRET || "mySecretKey",
        { expiresIn: "1h" }
      );
      res.cookie("token", token, authCookieOptions);

      res.json({ message: "Login successful" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Error logging in" });
    }
  })
  .post("/forgot-password", async (req, res) => {
    const email = req.body.email?.trim().toLowerCase();
    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return res.status(503).json({
        message: "Password reset email is not configured on the server.",
      });
    }
    if (process.env.NODE_ENV === "production" && !process.env.FRONTEND_URL) {
      return res.status(503).json({
        message: "Password reset frontend URL is not configured on the server.",
      });
    }

    try {
      const user = await UserModel.findOne({ email });
      if (user) {
        const resetToken = crypto.randomBytes(32).toString("hex");
        user.passwordResetToken = crypto
          .createHash("sha256")
          .update(resetToken)
          .digest("hex");
        user.passwordResetExpires = new Date(Date.now() + 15 * 60 * 1000);
        await user.save();

        const frontendUrl =
          process.env.FRONTEND_URL || "http://localhost:3000";
        const resetUrl = new URL("/reset-password", frontendUrl);
        resetUrl.searchParams.set("token", resetToken);
        resetUrl.searchParams.set("email", email);
        await sendPasswordResetEmail(email, resetUrl.toString());
      }

      return res.json({
        message:
          "If an account exists for that email, a password reset link has been sent.",
      });
    } catch (err) {
      console.error("Password reset request failed:", err);
      return res.status(500).json({
        message: "Unable to send a password reset email right now.",
      });
    }
  })
  .post("/reset-password", async (req, res) => {
    const { email, token, password } = req.body;
    if (!email || !token || !password) {
      return res.status(400).json({
        message: "Email, reset token, and new password are required.",
      });
    }
    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters long.",
      });
    }

    try {
      const hashedToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
      const user = await UserModel.findOne({
        email: email.trim().toLowerCase(),
        passwordResetToken: hashedToken,
        passwordResetExpires: { $gt: new Date() },
      });

      if (!user) {
        return res.status(400).json({
          message: "This password reset link is invalid or has expired.",
        });
      }

      user.password = await bcrypt.hash(password, 10);
      user.passwordResetToken = undefined;
      user.passwordResetExpires = undefined;
      await user.save();

      return res.json({
        message: "Password reset successfully. You can now sign in.",
      });
    } catch (err) {
      console.error("Password reset failed:", err);
      return res.status(500).json({ message: "Unable to reset password." });
    }
  })
  .post("/logout", (req, res) => {
    res.clearCookie("token", authCookieOptions);
    res.json({ message: "Logged out successfully" });
  });

module.exports = router;
