import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Mi <span>trayectoria</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Aprendiz de desarrollo de software</h4>
                <h5>SENA · Programa ADSO</h5>
              </div>
              <h3>AHORA</h3>
            </div>
            <p>
              Formación en análisis, diseño y desarrollo de software. Construyo
              proyectos web mientras aprendo.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Etapa práctica</h4>
                <h5>Tecnoparque SENA Medellín</h5>
              </div>
              <h3>PRÁCTICA</h3>
            </div>
            <p>
              Etapa práctica del programa ADSO, con experiencia en un entorno
              real de desarrollo de software.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
