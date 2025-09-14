import React from "react";
import "../styles/Header.css";

function Header() {
  return (
    <div className="header">
     <div className="header-left">
  <svg
    className="fb-logo"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 36 36"
    fill="#1877f2"
    height="32"
    width="32"
  >
    <path d="M36 18a18 18 0 1 0-20.8 17.8v-12.6h-4.9v-5.2h4.9v-4c0-4.8 2.9-7.5 7.3-7.5 2.1 0 4.4.4 4.4.4v4.8h-2.5c-2.5 0-3.2 1.6-3.2 3.2v3.9h5.5l-.9 5.2h-4.6V35.8A18 18 0 0 0 36 18" />
  </svg>
  <input
    type="text"
    placeholder="🔎Search Facebook"
    className="search-bar"
  />
</div>
    </div>
  );
}

export default Header;
