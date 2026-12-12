import React, { useMemo, useState } from "react";

const sampleDoctors = [
  { id:1, name:"Dr. Sarah Ahmed", specialty:"Cardiologist", location:"Lahore", experience:8, availability:"Available today" },
  { id:2, name:"Dr. Ali Khan", specialty:"Dermatologist", location:"Islamabad", experience:6, availability:"Available tomorrow" },
  { id:3, name:"Dr. Ayesha Malik", specialty:"Pediatrician", location:"Karachi", experience:10, availability:"Available today" }
];

export default function FindDoctorSearch({ doctors=sampleDoctors, onSelectDoctor=()=>{}, onNavigateResults }) {
  const [searchTerm,setSearchTerm] = useState("");
  const [selectedSpecialty,setSelectedSpecialty] = useState("All");
  const [selectedLocation,setSelectedLocation] = useState("All");

  const specialties = useMemo(() => ["All", ...new Set(doctors.map(d=>d.specialty).filter(Boolean))],[doctors]);
  const locations = useMemo(() => ["All", ...new Set(doctors.map(d=>d.location).filter(Boolean))],[doctors]);

  const handleSpecialtyChange = (event) => {
    const specialty = event.target.value;
    setSelectedSpecialty(specialty);
    if (specialty !== "All") {
      if (typeof onNavigateResults === "function") onNavigateResults(specialty);
      else window.location.assign(`/search-results?specialty=${encodeURIComponent(specialty)}`);
    }
  };

  const filteredDoctors = useMemo(() => {
    const query=searchTerm.trim().toLowerCase();
    return doctors.filter(doctor => {
      const matchesSearch=!query || [doctor.name,doctor.specialty,doctor.location].filter(Boolean).some(v=>v.toLowerCase().includes(query));
      const matchesSpecialty=selectedSpecialty==="All" || doctor.specialty===selectedSpecialty;
      const matchesLocation=selectedLocation==="All" || doctor.location===selectedLocation;
      return matchesSearch && matchesSpecialty && matchesLocation;
    });
  },[doctors,searchTerm,selectedSpecialty,selectedLocation]);

  return (
    <section className="doctor-search" aria-labelledby="doctor-search-heading">
      <h2 id="doctor-search-heading">Find a Doctor</h2>
      <p>Search by doctor name, specialty, or city to book an appointment.</p>
      <div className="doctor-search__filters">
        <label>Search<input type="search" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder="Enter doctor name or keyword" aria-label="Search doctors by name, specialty, or location" /></label>
        <label>Specialty<select value={selectedSpecialty} onChange={handleSpecialtyChange}>{specialties.map(s=><option key={s} value={s}>{s}</option>)}</select></label>
        <label>Location<select value={selectedLocation} onChange={e=>setSelectedLocation(e.target.value)}>{locations.map(l=><option key={l} value={l}>{l}</option>)}</select></label>
      </div>
      <div className="doctor-search__results" aria-live="polite">
        <h3>{filteredDoctors.length} doctor(s) found</h3>
        {filteredDoctors.length ? filteredDoctors.map(doctor=>(
          <article className="doctor-card" key={doctor.id}>
            <div><h4>{doctor.name}</h4><p>{doctor.specialty}</p><p>{doctor.location}</p><p>{doctor.experience} years of experience</p><p>{doctor.availability}</p></div>
            <button type="button" onClick={()=>onSelectDoctor(doctor)}>Book Appointment</button>
          </article>
        )) : <p role="status">No doctors match your search. Try another filter.</p>}
      </div>
    </section>
  );
}
