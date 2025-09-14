import React from "react";
import "../styles/ProfileHeader.css";

function ProfileHeader() {
  const friends = [
    "cordapia.jpg",
    "eric.jpg",
    "jaisong.jpg",
    "jepoy.jpg",
    "ledge.jpg",
    "wilfred.jpg",
  ]; // Replace with real friend image paths

  return (
    <div className="profile-header">
      {/* Cover Photo */}
      <img src="/we.jpg" alt="Cover" className="cover-photo" />

      {/* Profile Main Info */}
      <div className="profile-main">
        {/* Left Side: Profile + Name + Followers */}
        <div className="profile-left">
          <img src="/makmak.jpg" alt="Profile" className="profile-pic" />

          <div className="profile-details">
            <h2 className="profile-name">
              <span className="profile-name-bold">Rey MA RK</span>{" "}
              <span className="nickname">(Alad-ad Omas)</span>
            </h2>
            <p className="followers">3.3K followers • 445 following</p>

            {/* Friends circles */}
            <div className="friends-list">
              {friends.map((f, i) => (
                <img key={i} src={f} alt={`Friend ${i}`} className="friend-pic" />
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Action Buttons */}
        <div className="profile-actions">
          <button className="blue-btn">Professional dashboard</button>
          <button className="gray-btn">Edit</button>
          <button className="gray-btn">Advertise</button>
          <button className="gray-btn">▼</button>
        </div>
      </div>
    </div>
  );
}

export default ProfileHeader;
