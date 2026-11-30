import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const projects = [
  {
    title: "TECNOCORTE",
    categoria: "Landing page",
    descripcion:
      "Sistema integral diseñado para optimizar la administración y operación diaria de una barbería, permitiendo manejar de forma digital procesos clave como:",
    detalles: [
      "Gestión de citas y reservas para clientes.",
      "Control de personal (barberos) y horarios.",
      "Administración de servicios y control interno del negocio.",
    ],
    cierre:
      "Es uno de mis proyectos de desarrollo full-stack más destacados, combinando potencia en el backend con despliegues automatizados en la nube.",
    imagen: "/images/tecnocorte.webp",
    enlace: "https://tecno-corte-proyecto.vercel.app/",
  },
];

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  // Con una sola tarjeta no hay desplazamiento horizontal: no se fija la sección.
  if (translateX <= 0) return;

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Ancho real del desplazamiento horizontal
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Limpieza al desmontar el componente
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          {projects.length === 1 ? (
            <>
              Mi <span>proyecto</span>
            </>
          ) : (
            <>
              Mis <span>proyectos</span>
            </>
          )}
        </h2>
        <div
          className={
            projects.length === 1 ? "work-flex work-flex--single" : "work-flex"
          }
        >
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.categoria}</p>
                  </div>
                </div>
                <h4>Tecnologías y funciones</h4>
                <p>{project.descripcion}</p>
                {project.detalles && (
                  <ul className="work-list">
                    {project.detalles.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {project.cierre && <p>{project.cierre}</p>}
              </div>
              <WorkImage
                image={project.imagen}
                alt={project.title}
                link={project.enlace}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
