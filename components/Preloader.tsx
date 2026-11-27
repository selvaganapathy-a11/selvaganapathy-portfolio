
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setCount(100);

      const timeout = window.setTimeout(() => {
        setShow(false);
      }, 120);

      return () => window.clearTimeout(timeout);
    }

    const start = performance.now();
    let frame = 0;
    let finishTimeout = 0;

    const tick = (now: number) => {
      const progress = Math.min(
        100,
        Math.round(((now - start) / 1050) * 100)
      );

      setCount(progress);

      if (progress < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        finishTimeout = window.setTimeout(() => {
          setShow(false);
        }, 250);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(finishTimeout);
    };
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader"
          role="status"
          aria-label="Loading portfolio"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: reduceMotion ? 0 : 0.75,
            ease: [0.76, 0, 0.24, 1],
          }}
        >
          {/* Top identity */}
          <div className="preload-top">
            <span>PORTFOLIO / 2026</span>
            <span>FULL-STACK DEVELOPER</span>
          </div>

          {/* Center branding */}
          <div className="preload-center">
            <motion.div
              className="preload-name"
              initial={reduceMotion ? false : { y: "110%" }}
              animate={{ y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                delay: 0.12,
              }}
            >
              SK<span>.</span>
            </motion.div>

            <div className="preload-bottom">
              <span>
                ENGINEERING PRODUCTION-READY WEB APPLICATIONS
              </span>

              <strong>
                {String(count).padStart(3, "0")}
                <small>%</small>
              </strong>
            </div>

            <div
              className="preload-track"
              role="progressbar"
              aria-valuenow={count}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Portfolio introduction progress"
            >
              <i style={{ width: `${count}%` }} />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
