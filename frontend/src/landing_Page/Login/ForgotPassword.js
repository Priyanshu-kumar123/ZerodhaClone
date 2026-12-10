import React, { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const API_URL =
    process.env.REACT_APP_API_URL || "http://localhost:3002";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await fetch(`${API_URL}/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Could not request a password reset.");
        return;
      }

      setMessage(data.message);
    } catch (err) {
      console.error("Forgot password request failed:", err);
      setError("Could not reach the server. Please try again.");
    }
  };

  return (
    <div className="mb-5" style={{ maxWidth: "400px", margin: "2rem auto" }}>
      <h2>Forgot password?</h2>
      <p>Enter your account email and we will send a reset link.</p>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="resetEmail" className="form-label">
            Email:
          </label>
          <input
            type="email"
            id="resetEmail"
            className="form-control"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Send reset link
        </button>
      </form>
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

export default ForgotPassword;
