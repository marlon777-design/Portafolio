import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const stackFullStack = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Django",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "HTML & CSS",
  "Git & GitHub",
  "Vercel",
  "Render",
];

const stackAprendizaje = ["React", "Next.js", "Docker"];

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    // En táctil, cada tarjeta se despliega al tocarla.
    const cards = containerRef.current;
    const listeners: [HTMLDivElement, () => void][] = [];
    if (ScrollTrigger.isTouch) {
      cards.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          const onClick = () => handleClick(container);
          container.addEventListener("click", onClick);
          listeners.push([container, onClick]);
        }
      });
    }
    return () => {
      listeners.forEach(([el, fn]) => el.removeEventListener("click", fn));
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          L<span className="hat-h2">O QUE</span>
          <div>
            H<span className="do-h2">AGO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>FULL-STACK</h3>
              <h4>Descripción</h4>
              <p>
                Desarrollo aplicaciones web de principio a fin: interfaces en el
                front y APIs, lógica y bases de datos en el back.
              </p>
              <h5>Stack que manejo</h5>
              <div className="what-content-flex">
                {stackFullStack.map((tech) => (
                  <div className="what-tags" key={tech}>
                    {tech}
                  </div>
                ))}
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>APRENDIZAJE</h3>
              <h4>Descripción</h4>
              <p>
                Tecnologías que estoy aprendiendo actualmente para seguir
                creciendo como desarrollador.
              </p>
              <h5>En aprendizaje</h5>
              <div className="what-content-flex">
                {stackAprendizaje.map((tech) => (
                  <div className="what-tags" key={tech}>
                    {tech}
                  </div>
                ))}
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

// Alterna la tarjeta activa y oculta las demás.
function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
