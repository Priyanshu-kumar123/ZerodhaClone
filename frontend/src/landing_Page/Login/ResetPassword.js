import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const API_URL =
    process.env.REACT_APP_API_URL || "http://localhost:3002";
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await fetch(`${API_URL}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Could not reset the password.");
        return;
      }

      setMessage(data.message);
      setPassword("");
    } catch (err) {
      console.error("Password reset failed:", err);
      setError("Could not reach the server. Please try again.");
    }
  };

  return (
    <div className="mb-5" style={{ maxWidth: "400px", margin: "2rem auto" }}>
      <h2>Set a new password</h2>
      {!token || !email ? (
        <p className="alert alert-danger" role="alert">
          This password reset link is incomplete. Request a new one.
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="newPassword" className="form-label">
              New password:
            </label>
            <input
              type="password"
              id="newPassword"
              className="form-control"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              required
            />
            <div className="form-text">Use at least 8 characters.</div>
          </div>
          <button type="submit" className="btn btn-primary">
            Reset password
          </button>
        </form>
      )}
      {message && (
        <p className="mt-3 alert alert-info" role="status">
          {message}
        </p>
      )}
      {error && (
        <p className="mt-3 alert alert-danger" role="alert">
          {error}
        </p>
      )}
      <Link to="/login">Back to login</Link>
    </div>
  );
}

export default ResetPassword;
