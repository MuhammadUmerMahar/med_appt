import React, { useState } from "react";

export default function DoctorCard({ doctor={}, appointment=null, appointments=[], setAppointments, onCancel }) {
  const [status,setStatus] = useState(appointment?.status || "Scheduled");
  const [isCancelling,setIsCancelling] = useState(false);
  const doctorName=doctor.name || "Doctor";
  const canCancel=Boolean(appointment) && !["cancelled","completed"].includes(status.toLowerCase());

  function handleCancelAppointment() {
    if (!appointment || !canCancel || isCancelling) return;
    if (!window.confirm(`Are you sure you want to cancel your appointment with ${doctorName}?`)) return;
    const appointmentId=appointment.id ?? appointment.serialNumber;
    const current=Array.isArray(appointments) ? appointments : JSON.parse(localStorage.getItem("appointments") || "[]");
    const next=current.filter(item => (item.id ?? item.serialNumber) !== appointmentId);
    localStorage.setItem("appointments",JSON.stringify(next));
    if (typeof setAppointments==="function") setAppointments(next);
    setStatus("Cancelled");
    setIsCancelling(true);
    if (typeof onCancel==="function") onCancel(appointmentId,next);
  }

  return (
    <article className="doctor-card">
      {doctor.image && <img className="doctor-card-image" src={doctor.image} alt={doctorName} />}
      <div className="doctor-card-content">
        <h3>{doctorName}</h3>
        {doctor.specialty && <p>{doctor.specialty}</p>}
        {doctor.experience && <p>Experience: {doctor.experience}</p>}
        {doctor.location && <p>Location: {doctor.location}</p>}
        {appointment && <section className="doctor-appointment-details" aria-label="Appointment details">
          <p>Date: {appointment.date || "Not specified"}</p><p>Time: {appointment.time || "Not specified"}</p>
          <p>Status: <strong aria-live="polite">{status}</strong></p>
          {canCancel && <button type="button" onClick={handleCancelAppointment} disabled={isCancelling}>Cancel Appointment</button>}
          {status.toLowerCase()==="cancelled" && <p role="status">This appointment has been cancelled and removed from saved appointments.</p>}
        </section>}
      </div>
    </article>
  );
}
