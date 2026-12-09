const express = require("express");
const router = express.Router();
const passport = require("../config/passport");
const jwt = require("jsonwebtoken");
const isProduction = process.env.NODE_ENV === "production";

const requireGoogleOAuth = (req, res, next) => {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    return res.status(503).json({
      message: "Google OAuth is not configured on the server.",
    });
  }

  next();
};

// Google OAuth Routes
router
  .get(
    "/",
    requireGoogleOAuth,
    passport.authenticate("google", {
      scope: ["profile", "email"],
      prompt: "select_account",
    })
  )
  .get(
    "/callback",
    requireGoogleOAuth,
    passport.authenticate("google", {
      failureRedirect: process.env.FRONTEND_URL + "login",
    }),
    (req, res) => {
      const token = jwt.sign(
        { id: req.user._id, email: req.user.email },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.cookie("token", token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
      });

      res.redirect(process.env.DASHBOARD_URL);
    }
  );

module.exports = router;
