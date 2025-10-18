import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function BuzzBackground() {
  const [path, setPath] = useState("");
  const { scrollYProgress } = useScroll();

  // smoothly animate brightness from 0.6 → 1.0 as user scrolls
  const brightness = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  useEffect(() => {
    const swirl = [];
    const width = 1600;
    const segmentWidth = 70;
    let x = 0;

    for (let i = 0; i < width / segmentWidth; i++) {
      const isLoop = i % 6 === 0;
      if (isLoop) {
        swirl.push(`a70,70 0 1,1 140,0 a70,70 0 1,1 -140,0`);
      } else {
        swirl.push(`q30,-25 60,0 t60,0`);
      }
      x += segmentWidth;
    }

    setPath(`M0,250 ${swirl.join(" ")}`);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <motion.svg
        width="2400"
        height="800"
        viewBox="0 0 2400 800"
        className="absolute top-0 left-0 opacity-30"
        style={{
          filter: brightness.pipe((b) => `brightness(${b})`),
        }}
      >
        <motion.path
          d={path}
          stroke="#2b1b09" // darker honey brown
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="12 10"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: 14,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        />
      </motion.svg>
    </div>
  );
}
