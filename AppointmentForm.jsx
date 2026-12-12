import React, { useState } from "react";

export default function AppointmentForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const appointment = {
      name: name.trim(),
      phoneNumber: phoneNumber.trim(),
      date,
      time,
    };

    if (!appointment.name || !appointment.phoneNumber || !date || !time) {
      setError("Please complete all appointment fields.");
      return;
    }

    setError("");
    if (typeof onSubmit === "function") {
      onSubmit(appointment);
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="appointment-form" role="status">
        <h2>Appointment Request Submitted</h2>
        <p>Thank you, {name.trim()}. Your appointment request has been received.</p>
      </div>
    );
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <h2>Book an Appointment</h2>

      <div className="form-group">
        <label htmlFor="appointment-full-name">Name</label>
        <input
          id="appointment-full-name"
          name="name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your full name"
          autoComplete="name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="appointment-phone-number">Phone Number</label>
        <input
          id="appointment-phone-number"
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

      <div className="form-group">
        <label htmlFor="appointment-date">Date</label>
        <input
          id="appointment-date"
          name="date"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="appointment-time">Time</label>
        <input
          id="appointment-time"
          name="time"
          type="time"
          value={time}
          onChange={(event) => setTime(event.target.value)}
          required
        />
      </div>

      {error && <p role="alert">{error}</p>}

      <button type="submit">Submit Appointment</button>
    </form>
  );
}
