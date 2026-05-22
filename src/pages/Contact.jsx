import logoo from "../assets/images/17.jpg"

const Contact = () => {
  return (
    <div>
      <div className="contact">
        <div className="container">
          <div className="contact_box">
            <img className="logotip" src={logoo} alt="" />
            <div className="mini_contact">
              <h3>Let's talk about anything you need</h3>
              <div className="mini_mini_contact">
                <input type="text"  placeholder="Your name/company name" className="inp1"/>
                <input type="text" placeholder="Phone/E-mail" className="inp1"/>
              </div>
              <input type="text" placeholder="message" className="inp"/>
              <button className="bbb">Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
