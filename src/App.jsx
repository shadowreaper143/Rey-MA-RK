import React from "react";
import Header from "./components/Header";
import ProfileHeader from "./components/ProfileHeader";
import Tabs from "./components/Tabs";
import Intro from "./components/Intro";
import Photos from "./components/Photos";
import Friends from "./components/Friends";
import Post from "./components/Post";

import "./styles/App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <ProfileHeader />
      <Tabs />
      <div className="main-content">
        <div className="left-column">
          <Intro />
          <Photos />
          <Friends />
        </div>
        <div className="right-column">
          <Post
            user="Rey MA RK"
            content="Sure na jud ka saakoa? kay add na tika sa group chat sa akong pamilya"
            image="/public/post1.jpg"
          />
          <Post
            user="Rey MA RK"
            content="Another post example!"
            image="/public/post2.jpg"
            
          />
        </div>
      </div>
    </div>
  );
}

export default App;
