import React from "react";
import "../styles/Post.css";

function Post({ user, content, image, profilePic }) {
  return (
    <div className="post">
    
      <div className="post-header">
        <img
          src={profilePic || "/makmak.jpg"}
          alt="User"
          className="post-profile-pic"
        />
        <div className="post-user-info">
          <span className="post-user">{user}</span>
          <span className="post-time">2h · 🌍</span>
        </div>
      </div>

      <p className="post-content">{content}</p>

      {image && (
        <img src="/sure.jpg" alt="Post content" className="post-image" />
      )}
      <div className="post-actions">
        <button>👍 Like</button>
        <button>💬 Comment</button>
        <button>↗️ Share</button>
      </div>
    </div>
  );
}

export default Post;
