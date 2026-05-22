import React from "react";
import logo3 from "../assets/images/2.svg";

const Home = () => {
  return (
    <div className="home">
      <div className="container">
        <div className="home_box">
          <img src={logo3} alt="" />
          <div className="our">
            <h2 className="h2">Our company</h2>
            <p>
              Debuilds is a team of architects, interior design, and <br />{" "}
              contractors who help our clients not only to build <br /> their
              dream building, but also to feel comfortable <br /> after the
              building is used. <br />
              <br /> We already handled
            </p>
            <div className="plus">
              <h3>50+Clients</h3>
              <h3>30+House</h3>
              <h3>20+Hoilding</h3>
            </div>
            <button className="btn2">See more</button>
          </div>
        </div>{" "}
        <div className="our_servises">
          <br />
          <h2 className="h2">Our services</h2>
          <p>
            Our services include building <br /> new buildings and renovating old
            buildings
          </p>
        </div><br />

        <div className="design">
          <div className="design_box">
            <h3 className="h4"> Design building house</h3>
            <p className="p4">We have an architect for <br /> design new buildings</p>
          </div>

          <div className="interior">
            <h3>Interior design</h3>
            <p>
              We have an interior designer <br /> for design your perfect <br /> inside house
            </p>
          </div>

          <div className="build">
            <h3>Build from scratch</h3>
            <p>
              We have an contractor for <br /> build new building from <br /> scratch
            </p>
          </div>

          <div className="renovation">
            <h3>Renovation</h3>
            <p>We can also renovate or <br /> rebuilds new buildings/house</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
