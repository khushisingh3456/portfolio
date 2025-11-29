import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const AnimatedBackground = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const options = useMemo(
    () => ({
      background: { color: { value: "transparent" } }, // transparent background
      fpsLimit: 60,
      interactivity: {
        events: {
          onHover: { enable: true, mode: "repulse" },
          resize: true,
        },
        modes: { repulse: { distance: 100 } },
      },
      particles: {
        color: { value: "#00ff99" },
        links: {
          color: "#00ff99",
          distance: 150,
          enable: true,
          opacity: 0.5,
        },
        move: { enable: true, speed: 2 },
        number: { value: 80 },
        opacity: { value: 0.7 },
        shape: { type: "circle" },
        size: { value: { min: 1, max: 3 } },
      },
      detectRetina: true,
    }),
    []
  );

  if (!init) return null;

  // ✅ Important: Make this fixed and behind everything
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10">
      <Particles id="tsparticles" options={options} />
    </div>
  );
};

export default AnimatedBackground;
