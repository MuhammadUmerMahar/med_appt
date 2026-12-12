import React, { useState } from "react";

const defaultProfile = {
  name: "Alex Johnson",
  email: "alex.johnson@example.com",
  phone: "+1 555 010 2040",
  specialty: "Patient",
  bio: "Welcome to CarePoint. Keep your profile information up to date."
};

export default function ProfileCard({ profile = defaultProfile, onSave }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: profile.name || "",
    email: profile.email || "",
    phone: profile.phone || "",
    specialty: profile.specialty || "",
    bio: profile.bio || ""
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setSaved(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      return;
    }
    if (onSave) onSave(formData);
    setIsEditing(false);
    setSaved(true);
  };

  const handleCancel = () => {
    setFormData({
      name: profile.name || "",
      email: profile.email || "",
      phone: profile.phone || "",
      specialty: profile.specialty || "",
      bio: profile.bio || ""
    });
    setIsEditing(false);
    setSaved(false);
  };

  const styles = {
    card: { maxWidth: 520, margin: "24px auto", padding: 24, border: "1px solid #e2e8f0", borderRadius: 16, background: "#fff", boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)", fontFamily: "Arial, sans-serif", color: "#1e293b" },
    heading: { margin: "0 0 18px", color: "#0f766e" },
    avatar: { width: 76, height: 76, borderRadius: "50%", display: "grid", placeItems: "center", background: "#ccfbf1", color: "#0f766e", fontSize: 28, fontWeight: 700, marginBottom: 14 },
    field: { display: "grid", gap: 6, marginBottom: 14 },
    input: { width: "100%", boxSizing: "border-box", padding: "11px 12px", border: "1px solid #cbd5e1", borderRadius: 8, fontSize: 15 },
    button: { padding: "10px 16px", border: 0, borderRadius: 8, background: "#0f766e", color: "#fff", fontWeight: 600, cursor: "pointer", marginRight: 8 },
    secondary: { padding: "10px 16px", border: "1px solid #cbd5e1", borderRadius: 8, background: "#fff", color: "#334155", fontWeight: 600, cursor: "pointer" },
    detail: { margin: "9px 0", color: "#475569", overflowWrap: "anywhere" }
  };

  return (
    <section style={styles.card} aria-label="User profile">
      <h2 style={styles.heading}>My Profile</h2>
      {!isEditing ? (
        <>
          <div style={styles.avatar} aria-hidden="true">
            {(formData.name.trim().charAt(0) || "U").toUpperCase()}
          </div>
          <h3>{formData.name || "Your name"}</h3>
          <p style={styles.detail}><strong>Email:</strong> {formData.email || "Not provided"}</p>
          <p style={styles.detail}><strong>Phone:</strong> {formData.phone || "Not provided"}</p>
          <p style={styles.detail}><strong>Role:</strong> {formData.specialty || "Not specified"}</p>
          <p style={styles.detail}>{formData.bio}</p>
          <button type="button" style={styles.button} onClick={() => setIsEditing(true)}>
            Edit Profile
          </button>
          {saved && <p role="status" style={{ color: "#0f766e" }}>Profile updated successfully.</p>}
        </>
      ) : (
        <form onSubmit={handleSubmit}>
          <h3>Edit Profile</h3>
          <label style={styles.field}>
            Name
            <input style={styles.input} name="name" value={formData.name} onChange={handleChange} required />
          </label>
          <label style={styles.field}>
            Email
            <input style={styles.input} type="email" name="email" value={formData.email} onChange={handleChange} required />
          </label>
          <label style={styles.field}>
            Phone Number
            <input style={styles.input} type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
          </label>
          <label style={styles.field}>
            Role
            <input style={styles.input} name="specialty" value={formData.specialty} onChange={handleChange} />
          </label>
          <label style={styles.field}>
            About
            <textarea style={{ ...styles.input, minHeight: 90, resize: "vertical" }} name="bio" value={formData.bio} onChange={handleChange} />
          </label>
          <button type="submit" style={styles.button}>Save Changes</button>
          <button type="button" style={styles.secondary} onClick={handleCancel}>Cancel</button>
        </form>
      )}
    </section>
  );
}
