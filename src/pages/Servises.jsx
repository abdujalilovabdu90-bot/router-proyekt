import logo7 from "../assets/images/5.svg";
import logo8 from "../assets/images/6.svg";
import logo9 from "../assets/images/7.svg";
import logo10 from "../assets/images/8.svg";
import logo11 from "../assets/images/9.png";
import logo12 from "../assets/images/10.png";

const Servises = () => {
  return (
    <div className="services">
      <div className="container">
        <div className="services_box">
          <div className="box5">
            <img src={logo9} alt="" />
            <div className="mini5">
              <h3>Design building/house</h3>
              <p>
                We have an architect for <br /> design new buildings
              </p>
            </div>
          </div>

          <div className="box6">
            <img src={logo10} alt="" />
            <h3>Interior Design</h3>
            <p>
              We have an interior designer for design your perfect <br /> inside
              house
            </p>
          </div>

          <div className="box7">
            <img src={logo8} alt="" />
            <h3>Build from scratch</h3>
            <p>
              We have an contractor for <br /> build new building from <br />{" "}
              scratch
            </p>
          </div>

          <div className="box8">
            <img src={logo7} alt="" />
            <h3>Renovation</h3>
            <p>We can also renovate or rebuilds new buildings/house</p>
          </div>
        </div>{" "}
        <div className="boxx">
          <img className="rasm99" src={logo11} alt="" />
          <img className="rasm99" src={logo12} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Servises;
