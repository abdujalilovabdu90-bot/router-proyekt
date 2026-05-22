import logo20 from "../assets/images/11.jpg";
import logo21 from "../assets/images/12.jpg";
import logo22 from "../assets/images/13.jpg";
import logo23 from "../assets/images/14.jpg";
import logo24 from "../assets/images/15.jpg";
import logo25 from "../assets/images/16.jpg";

const Gallery = () => {
  return (
    <div>
      <div className="gallery">
        <div className="container">
          <div className="gallery_box">
            <div className="card">
              <div className="card_box">
                <img className="rasiim" src={logo21} alt="" />
                <div className="mini_card">
                  <h3 className="hhh">Interior design</h3>
                  <p>3 Months work time</p>
                  <button className="buttoon">See process</button>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card_box">
                <img className="rasiim" src={logo22} alt="" />
                <div className="mini_card">
                  <h3 className="hhh">Build modern house</h3>
                  <p>3 Months work time</p>
                  <button className="buttoon">See process</button>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card_box">
                <img className="rasiim" src={logo20} alt="" />
                <div className="mini_card">
                  <h3 className="hhh">Build villa two floors</h3>
                  <p>3 Months work time</p>
                  <button className="buttoon">See process</button>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card_box">
                <img className="rasiim" src={logo23} alt="" />
                <div className="mini_card">
                  <h3 className="hhh">Modern interior design</h3>
                  <p>3 Months work time</p>
                  <div className="bbttnn">See process</div>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card_box">
                <img className="rasiim" src={logo24} alt="" />
                <div className="mini_card">
                  <h3 className="hhh">Renovation co working room</h3>
                  <p>3 Months work time</p>
                  <button className="buttoon">See process</button>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card_box">
                <img className="rasiim" src={logo25} alt="" />
                <div className="mini_card">
                  <h3 className="hhh">Real estate house</h3>
                  <p>3 Months work time</p>
                  <button className="buttoon">See process</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
