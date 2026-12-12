import React, { useState } from "react";
import Popup from "./Popup";

export default function GiveReviews({ report={serialNumber:"REPORT-001"}, reviewData={}, setReviewData=()=>{}, onSubmit }) {
  const [name,setName] = useState("");
  const [rating,setRating] = useState("5");
  const [review,setReview] = useState("");
  const [error,setError] = useState("");
  const alreadyReviewed = Boolean(reviewData[report.serialNumber]);

  function handleSubmit(event, closePopup) {
    event.preventDefault();
    if (!name.trim() || !review.trim()) {
      setError("Please enter your name and review before submitting.");
      return;
    }
    const savedReview = { name:name.trim(), rating:Number(rating), review:review.trim(), serialNumber:report.serialNumber, submittedAt:new Date().toISOString() };
    setReviewData(previous => ({ ...previous, [report.serialNumber]:savedReview }));
    if (typeof onSubmit==="function") onSubmit(savedReview);
    setError("");
    closePopup();
  }

  return (
    <section className="give-reviews" aria-label="Report review">
      {alreadyReviewed ? (
        <button type="button" disabled aria-disabled="true">Review Given</button>
      ) : (
        <Popup title="Give Review" trigger={<button type="button">Give Review</button>}>
          {(closePopup) => (
            <form className="review-popup-form" onSubmit={event=>handleSubmit(event,closePopup)}>
              <h2>Give Your Review</h2>
              <p>Report: {report.serialNumber}</p>
              <label htmlFor={`review-name-${report.serialNumber}`}>Name</label>
              <input id={`review-name-${report.serialNumber}`} name="name" value={name} onChange={e=>setName(e.target.value)} required />
              <label htmlFor={`review-rating-${report.serialNumber}`}>Rating</label>
              <select id={`review-rating-${report.serialNumber}`} name="rating" value={rating} onChange={e=>setRating(e.target.value)}>
                <option value="1">1 - Poor</option><option value="2">2 - Fair</option><option value="3">3 - Good</option><option value="4">4 - Very good</option><option value="5">5 - Excellent</option>
              </select>
              <label htmlFor={`review-text-${report.serialNumber}`}>Review</label>
              <textarea id={`review-text-${report.serialNumber}`} name="review" value={review} onChange={e=>setReview(e.target.value)} rows="4" required />
              {error && <p role="alert">{error}</p>}
              <button type="submit">Submit Review</button>
              <button type="button" className="text-button" onClick={closePopup}>Cancel</button>
            </form>
          )}
        </Popup>
      )}
    </section>
  );
}
