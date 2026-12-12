import React, { useState } from "react";

const REGISTER_API_URL = "/api/auth/register";

export default function Sign_Up() {
  const [formData, setFormData] = useState({ role:"Patient", name:"", email:"", phone:"", password:"" });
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
      const response = await fetch(REGISTER_API_URL, {
        method: "POST",
        headers: { "Content-Type":"application/json", Accept:"application/json" },
        body: JSON.stringify(formData)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || result.message || "Registration failed.");
      if (result.authtoken) {
        sessionStorage.setItem("authToken", result.authtoken);
        localStorage.setItem("authToken", result.authtoken);
      }
      setMessage(result.message || "Account registered successfully.");
      setFormData({ role:"Patient", name:"", email:"", phone:"", password:"" });
    } catch (error) {
      setMessage(error.message || "Unable to connect to registration service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="signup-page">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h1>Create Your Account</h1>
        <p>Sign up to get started with CarePoint.</p>
        <label htmlFor="role">Role</label>
        <select id="role" name="role" value={formData.role} onChange={handleChange} required>
          <option value="Patient">Patient</option><option value="Doctor">Doctor</option>
        </select>
        <label htmlFor="name">Full Name</label>
        <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} autoComplete="name" required />
        <label htmlFor="email">Email Address</label>
        <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} autoComplete="email" required />
        <label htmlFor="phone">Phone Number</label>
        <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} autoComplete="tel" required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" value={formData.password} onChange={handleChange} minLength={8} autoComplete="new-password" required />
        <button type="submit" disabled={loading}>{loading ? "Creating Account..." : "Sign Up"}</button>
        {message && <p role="status" aria-live="polite">{message}</p>}
      </form>
    </main>
  );
}
