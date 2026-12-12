import React, { useState } from "react";

export default function AppointmentFormIC({ onSubmit }) {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phoneNumber.trim();

    if (!trimmedName || !trimmedPhone) {
      setError("Please enter your name and phone number.");
      return;
    }

    setError("");
    if (onSubmit) {
      onSubmit({ name: trimmedName, phoneNumber: trimmedPhone });
    }
  }

  return (
    <form className="appointment-form-ic" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="appointment-name">Name</label>
        <input
          id="appointment-name"
          name="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
          autoComplete="name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="appointment-phone">Phone Number</label>
        <input
          id="appointment-phone"
          name="phoneNumber"
          type="tel"
          value={phoneNumber}
          onChange={(event) => setPhoneNumber(event.target.value)}
          placeholder="Enter your phone number"
          autoComplete="tel"
          inputMode="tel"
          required
        />
      </div>

      {error && <p role="alert">{error}</p>}

      <button type="submit">Submit Appointment</button>
    </form>
  );
}
