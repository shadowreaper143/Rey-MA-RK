import React from "react";
import "../styles/Photos.css";

function Photos() {
  return (
    <div className="photos">
      <h3>Photos</h3>
      <div className="photo-grid">
        <img src="/jan.jpg" alt="Photo 1" />
        <img src="/sen.jpg" alt="Photo 2" />
        <img src="/profile.jpg" alt="Photo 3" />
      </div>
    </div>
  );
}

export default Photos;
