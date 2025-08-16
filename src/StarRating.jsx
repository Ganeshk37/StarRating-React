import React, { useState } from "react";

const StarRating = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  const stars = ["Bad", "Poor", "Average", "Good", "Excellent"];

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="card shadow w-50 p-4 text-center">
        <h5 className="mb-4 fw-bold">Rate Us.....😊!</h5>

        {/* Star Row */}
        <div style={{ whiteSpace: "nowrap" }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              style={{
                fontSize: "2rem",
                cursor: "pointer",
                color: star <= (hover || rating) ? "#ffc107" : "#ccc",
                marginRight: "10px"
              }}
            >
              ★
            </span>
          ))}
        </div>

        {/* Rating Text */}
      <div className="mt-3">
  {rating > 0 ? (
    <>
      <strong className="d-block mb-2">{rating}/5 Rating</strong>
      <div
        style={{
          fontSize: "1.2rem",
          fontWeight: "bold",
          color: hover ? "#e75f5fff":"#28a745", // Yellow on hover, green when selected
          transition: "color 0.3s ease"
        }}
      >
        {stars[(hover || rating) - 1]}
      </div>
    </>
  ) : (
    <div style={{ color: "#888" }}>No rating selected</div>
  )}
</div>

      </div>
    </div>
  );
};

export default StarRating;
