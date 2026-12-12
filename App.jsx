import React, { useState } from "react";
import "./App.css";
import Navbar from "./Navbar";
import FindDoctorSearch from "./FindDoctorSearch";
import AppointmentFormIC from "./AppointmentFormIC";
import AppointmentForm from "./AppointmentForm";
import GiveReviews from "./GiveReviews";
import ProfileCard from "./ProfileCard";
import Login from "./Login";
import Sign_Up from "./Sign_Up";
import AboutUs from "./AboutUs";
import { NotificationProvider, useNotification } from "./Notification";

function CarePointContent() {
  const [page,setPage]=useState("home");
  const [selectedDoctor,setSelectedDoctor]=useState(null);
  const [user,setUser]=useState(null);
  const [reviewData,setReviewData]=useState({});
  const [appointments,setAppointments]=useState(()=>JSON.parse(localStorage.getItem("appointments") || "[]"));
  const {showNotification}=useNotification();

  const navigate=(destination)=>{
    const next=destination.replace(/^\//,"") || "home";
    setPage(next==="appointments" ? "appointments" : next);
    window.scrollTo({top:0,behavior:"smooth"});
  };
  const handleAppointment=(details)=>{
    const record={...details,id:crypto.randomUUID(),status:"Scheduled",doctor:selectedDoctor};
    const next=[...appointments,record];
    setAppointments(next);
    localStorage.setItem("appointments",JSON.stringify(next));
    showNotification(`Appointment request received for ${details.name}.`,"success");
    setSelectedDoctor(null);
    setPage("home");
  };

  const searchParams=new URLSearchParams(window.location.search);
  const searchSpecialty=searchParams.get("specialty") || "";
  const searchRoute=window.location.pathname==="/search-results";

  return (
    <div className="carepoint-app">
      <Navbar user={user} onLogout={()=>{setUser(null);showNotification("You have logged out.","info");}} onNavigate={navigate} />
      <main className="page-shell">
        {page==="home" && !searchRoute && <>
          <section className="hero"><p className="eyebrow">CARE THAT COMES FIRST</p><h1>Your health, our priority.</h1><p>Find trusted healthcare professionals and request an appointment with ease.</p><button className="primary-button" onClick={()=>navigate("appointments")}>Book an appointment</button></section>
          <section className="content-section"><h2>Find the right doctor</h2><FindDoctorSearch onSelectDoctor={doctor=>{setSelectedDoctor(doctor);setPage("appointments");}} onNavigateResults={specialty=>{window.history.pushState({}, "", `/search-results?specialty=${encodeURIComponent(specialty)}`);setPage("search-results");}} /></section>
          <section className="content-section"><AboutUs /></section>
          <section className="content-section"><h2>Patient feedback</h2><GiveReviews report={{serialNumber:"CP-REVIEW-001"}} reviewData={reviewData} setReviewData={setReviewData} onSubmit={()=>showNotification("Thank you for sharing your review.","success")} /></section>
          {appointments.length>0 && <section className="content-section"><h2>Your appointments</h2>{appointments.map(a=><article key={a.id}><p>{a.name} — {a.date || "Date pending"} {a.time || ""}</p></article>)}</section>}
        </>}
        {searchRoute && <section className="content-section"><h1>Doctor Search Results</h1><p>Specialty: <strong>{searchSpecialty}</strong></p><FindDoctorSearch onSelectDoctor={doctor=>{setSelectedDoctor(doctor);setPage("appointments");}} /></section>}
        {page==="appointments" && <section className="content-section narrow"><h1>Book an Appointment</h1>{selectedDoctor && <p className="selected-doctor">Selected doctor: <strong>{selectedDoctor.name}</strong> — {selectedDoctor.specialty}</p>}<AppointmentFormIC onSubmit={handleAppointment}/><AppointmentForm onSubmit={handleAppointment}/><button className="text-button" onClick={()=>setPage("home")}>Back to home</button></section>}
        {page==="login" && <section className="content-section narrow"><Login onLogin={loggedInUser=>{setUser(loggedInUser);navigate("home");}} /></section>}
        {page==="signup" && <section className="content-section narrow"><Sign_Up /></section>}
        {page==="profile" && <section className="content-section"><ProfileCard profile={user || undefined} onSave={profile=>{setUser(profile);showNotification("Profile updated.","success");}} /></section>}
        {page==="search-results" && !searchRoute && <section className="content-section"><h1>Doctor Search Results</h1><p>Selected specialty: {searchSpecialty}</p></section>}
      </main>
      <footer className="site-footer">© {new Date().getFullYear()} CarePoint. Healthcare made easier.</footer>
    </div>
  );
}

export default function App() {
  return <NotificationProvider><CarePointContent /></NotificationProvider>;
}
