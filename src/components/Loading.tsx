import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Cuando termina la carga, se muestra la M completa y luego se abre el sitio.
  useEffect(() => {
    if (percent < 100) return;
    const timer = setTimeout(() => setLoaded(true), 600);
    return () => clearTimeout(timer);
  }, [percent]);

  useEffect(() => {
    if (!loaded) return;
    let exitTimer: ReturnType<typeof setTimeout> | undefined;
    setClicked(true);
    import("./utils/initialFX").then((module) => {
      exitTimer = setTimeout(() => {
        if (module.initialFX) module.initialFX();
        setIsLoading(false);
      }, 900);
    });
    return () => clearTimeout(exitTimer);
  }, [loaded, setIsLoading]);

  return (
    <div className={`loading-screen ${clicked ? "loading-out" : ""}`}>
      <div className="loading-content">
        <svg
          className="loading-m"
          viewBox="0 0 200 150"
          role="img"
          aria-label="Letra M"
        >
          <path
            className="loading-m-fill"
            d="M20 140 V10 H50 L100 92 L150 10 H180 V140 H150 V52 L108 120 H92 L50 52 V140 Z"
          />
          <path
            className="loading-m-stroke"
            pathLength={1}
            d="M20 140 V10 H50 L100 92 L150 10 H180 V140 H150 V52 L108 120 H92 L50 52 V140 Z"
          />
        </svg>
        <div className="loading-bar">
          <div className="loading-bar-fill" style={{ width: `${percent}%` }} />
        </div>
        <p className="loading-percent">
          Cargando <span>{percent}%</span>
        </p>
      </div>
    </div>
  );
};

export default Loading;

// Control de progreso de la carga del modelo 3D.
export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;

  let interval = setInterval(() => {
    if (percent <= 50) {
      let rand = Math.round(Math.random() * 5);
      percent = percent + rand;
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        percent = percent + Math.round(Math.random() * 2);
        setLoading(percent);
        if (percent > 91) {
          clearInterval(interval);
        }
      }, 250);
    }
  }, 100);

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent++;
          setLoading(percent);
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 2);
    });
  };

  function clear() {
    clearInterval(interval);
  }
  return { loaded, percent, clear };
};
