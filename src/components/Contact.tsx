import { MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contacto</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h2>
              Desarrollado por <br /> <span>Marlon Palacios Moreno</span>
            </h2>
            <div className="contact-links">
              <a
                className="contact-social"
                href="mailto:marlonpalaciosmoreno8@gmail.com"
              >
                marlonpalaciosmoreno8@gmail.com
              </a>
              <a
                className="contact-social"
                href="https://github.com/marlon777-design"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/marlon777-design
              </a>
              <p className="contact-location">Bello, Antioquia · Colombia</p>
            </div>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
