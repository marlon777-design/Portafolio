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
                <h4>Etapa práctica</h4>
                <h5>Tecnoparque SENA Medellín</h5>
              </div>
              <h3>AHORA</h3>
            </div>
            <p>
              Práctica en un entorno real de desarrollo de software, construyendo
              aplicaciones web con un equipo.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Estudios</h4>
                <h5>SENA</h5>
              </div>
              <h3>ANTES</h3>
            </div>
            <p>
              Formación en análisis, diseño y desarrollo de software. Construí
              mis primeros proyectos web mientras aprendía.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
