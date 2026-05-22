import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer_box">
            <div className="footer_mini_box">
              <h1>DB-</h1>
              <p>
                Lizenzo street number 12 <br /> Jakarta, Indonesia
              </p>
              <button className="btn">Get directions</button>
            </div>

            <div className="footer_mini_box">
              <h1>Menu</h1>
              <p>Home</p>
              <p>About</p>
              <p>Gallery</p>
              <p>Service</p>
            </div>

            <div className="footer_mini_box">
              <h1>Contact</h1>
              <p>E-mail</p>
              <p>Mobile</p>
              <p>Whatsapp</p>
              <p>Fax</p>
            </div>
            <div className="footer_mini_box">
              <h1>Career</h1>
              <p>Job</p>
              <p>Part-time</p>
              <p>Internship</p>
              <p>Service</p>
            </div>

            <div className="footer_mini_box">
              <h1>Businnes</h1>
              <p>Affiliate</p>
              <p>Collaboration</p>
              <p>Investment</p>
              <p>People</p>
            </div>
          </div>
        </div>
      </footer>
      <p className="pp">2021 - Copyright ZHB Studio</p><br /><br />
    </>
  );
};

export default Footer;
