import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo1 from "../assets/images/1.svg"

const Nav = () => {
  return (
    <nav className="nav">
      <div className="container">
        <div className="nav_box">
          <Link to="/">
            <img className="img" src={logo1} alt="" />
          </Link>
          <ul className="nav_list">
            <li>
              <NavLink to="/" className="nav_link">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className="nav_link">
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" className="nav_link">Services</NavLink>
            </li>
            <li>
              <NavLink to="/gallery" className="nav_link">Gallery</NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="nav_link">Contact</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
