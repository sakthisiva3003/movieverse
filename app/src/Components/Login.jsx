import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

export default function Login({ apiBase = "http://localhost:5000/api", setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      const res = await axios.post(`${apiBase}/login`, {
        username: email, // backend expects "username"
        password,
      });

      // ✅ Save JWT
      localStorage.setItem("token", res.data.token);

      // ✅ Update parent state
      setUser({ email });

      setMessage(res.data.message || "Login successful!");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed. Try again.");
    }
  };

  const handleRegister = async () => {
    setError("");
    setMessage("");
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      const res = await axios.post(`${apiBase}/register`, {
        username: email,
        password,
      });

      setMessage(res.data.message || "Registration successful!");

      // ✅ Auto-login after registration
      localStorage.setItem("token", res.data.token);
      setUser({ email });
    } catch (err) {
      setError(err.response?.data?.error || "Register failed.");
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Login / Register</h2>

        {error && <p className="error">{error}</p>}
        {message && <p className="success">{message}</p>}

        <input
          type="email"
          placeholder="Email / Username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
        <button type="button" onClick={handleRegister}>
          Register
        </button>
      </form>
    </div>
  );
}
