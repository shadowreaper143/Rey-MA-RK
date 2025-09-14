import React from "react";
import "../styles/Friends.css";

function Friends() {
  return (
    <div className="friends">
      <h3>Friends</h3>
      <div className="friend-grid">
        <div className="friend">
          <img src="/profile.jpg" alt="Friend 1" />
          <p>John Doe</p>
        </div>
        <div className="friend">
          <img src="/wilfred.jpg" alt="Friend 2" />
          <p>wilfred</p>
        </div>
        <div className="friend">
          <img src="/jepoy.jpg" alt="Friend 3" />
          <p>Jepoy</p>
        </div>
      </div>
    </div>
  );
}

export default Friends;
