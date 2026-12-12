import React, { useState } from "react";

const LOGIN_API_URL = "/api/auth/login";

export default function Login({ onLogin }) {
  const [formData, setFormData] = useState({ email:"", password:"" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);
    try {
      const response = await fetch(LOGIN_API_URL, {
        method: "POST",
        headers: { "Content-Type":"application/json", Accept:"application/json" },
        body: JSON.stringify(formData)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || result.message || "Login failed.");
      if (result.authtoken) {
        sessionStorage.setItem("authToken", result.authtoken);
        localStorage.setItem("authToken", result.authtoken);
      }
      if (typeof onLogin === "function") onLogin(result.user, result.authtoken);
      setMessage(result.message || "Login successful.");
    } catch (error) {
      setMessage(error.message || "Unable to connect to authentication service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>
        <p>Log in to your CarePoint account.</p>
        <label htmlFor="login-email">Email Address</label>
        <input id="login-email" name="email" type="email" value={formData.email} onChange={handleChange} autoComplete="email" required />
        <label htmlFor="login-password">Password</label>
        <input id="login-password" name="password" type="password" value={formData.password} onChange={handleChange} autoComplete="current-password" required />
        <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
        {message && <p role="status" aria-live="polite">{message}</p>}
      </form>
    </main>
  );
}
