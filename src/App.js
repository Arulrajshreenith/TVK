import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert("Sign In Successful! (Demo)");
    }, 1500);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Logo / Icon */}
        <div className="logo-wrapper">
          <div className="logo-icon">⚡</div>
        </div>

        {/* Header */}
        <div className="header">
          <h1 className="title">TVK Account Managementsss</h1>
          <p className="subtitle">Tamil Nadu Vetri Kazhagam · Salem West</p>
        </div>

        {/* Form */}
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <div className="input-wrapper">
              <span className="input-icon">👤</span>
              <input
                type="text"
                id="username"
                placeholder="Enter Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input
                type="password"
                id="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button
            type="submit"
            className={`sign-in-btn ${isLoading ? "loading" : ""}`}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className="spinner"></span>
                Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </button>

          {/* <div className="footer-links">
            <a href="#forgot">Forgot Password?</a>
            <span className="divider">·</span>
            <a href="#help">Need Help?</a>
          </div> */}
        </form>

        {/* Footer */}
        <div className="footer">
          <p>© 2026 TVK · All rights reserved</p>
        </div>
      </div>
    </div>
  );
};

export default App;