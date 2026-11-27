import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const enlaces = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".header ul a")
    );
    const onClick = (e: Event) => {
      if (window.innerWidth > 1024) {
        e.preventDefault();
        const section = (e.currentTarget as HTMLAnchorElement).getAttribute("data-href");
        smoother.scrollTo(section, true, "top top");
      }
    };
    const onResize = () => ScrollSmoother.refresh(true);

    enlaces.forEach((el) => el.addEventListener("click", onClick));
    window.addEventListener("resize", onResize);
    return () => {
      enlaces.forEach((el) => el.removeEventListener("click", onClick));
      window.removeEventListener("resize", onResize);
      smoother?.kill();
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          Marlon
        </a>
        <span className="navbar-connect">Aprendiz de software · SENA</span>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="SOBRE MÍ" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="PROYECTOS" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACTO" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
