import React from "react";
import Nav from "./Nav";
import Intro from "./Intro";

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header_box">
            <Nav/>
            <Intro/>
        </div>
      </div>
    </header>
  );
};

export default Header;
