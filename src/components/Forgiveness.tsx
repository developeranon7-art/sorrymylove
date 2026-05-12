"use client";

import { motion } from "framer-motion";
import { useState, useCallback } from "react";

export default function Forgiveness() {
  const herName = process.env.NEXT_PUBLIC_HER_NAME || "My Love";
  const [forgiven, setForgiven] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const handleYes = useCallback(async () => {
    setForgiven(true);
    const confetti = (await import("canvas-confetti")).default;

    const count = 3;
    const defaults = {
      spread: 360,
      ticks: 100,
      gravity: 0.6,
      decay: 0.94,
      startVelocity: 30,
      colors: ["#ff6b9d", "#ff4757", "#ffa502", "#ff6348", "#ff9ff3"],
    };

    const shoot = () => {
      confetti({
        ...defaults,
        particleCount: 80,
        origin: { x: Math.random(), y: Math.random() * 0.5 },
      });
    };

    for (let i = 0; i < count; i++) {
      setTimeout(shoot, i * 300);
    }

    setTimeout(() => {
      confetti({
        ...defaults,
        particleCount: 200,
        origin: { x: 0.5, y: 0.3 },
        spread: 120,
        startVelocity: 45,
      });
    }, 1200);
  }, []);

  const handleNo = useCallback(() => {
    const newCount = noCount + 1;
    setNoCount(newCount);

    if (newCount <= 5) {
      setNoPos({
        x: (Math.random() - 0.5) * 300,
        y: (Math.random() - 0.5) * 200,
      });
    }
  }, [noCount]);

  const noMessages = [
    "Are you sure? 🥺",
    "Think again? 💔",
    "Really? 😢",
    "You know you want to... 💕",
    "Last chance! 🌹",
    "Okay you win, but I'll keep trying! 💪",
  ];

  const noText =
    noCount >= noMessages.length
      ? noMessages[noMessages.length - 1]
      : noMessages[noCount];

  return (
    <section className="relative z-10 py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        {!forgiven ? (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="text-6xl mb-6"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌹
            </motion.div>

            <h2 className="font-heading text-4xl md:text-5xl font-bold text-rose-900 mb-4">
              Will You Forgive Me?
            </h2>

            <div className="w-16 h-0.5 bg-gradient-to-r from-rose-300 to-pink-400 mx-auto mb-8" />

            <p className="text-lg text-rose-700/80 mb-10 max-w-lg mx-auto">
              {herName}, I know I don&apos;t deserve it. But I&apos;m hoping
              with all my heart that you can find it in you to give me one more
              chance.
            </p>

            <div className="flex items-center justify-center gap-8">
              <motion.button
                className="px-10 py-4 bg-gradient-to-r from-rose-400 to-pink-500 text-white font-semibold rounded-full shadow-lg shadow-rose-300/50 text-lg hover:shadow-xl hover:shadow-rose-300/60 transition-shadow"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleYes}
              >
                Yes! 💕
              </motion.button>

              <motion.button
                className="px-10 py-4 bg-white text-rose-600 font-semibold rounded-full border-2 border-rose-200 shadow-lg text-lg hover:bg-rose-50 transition-colors"
                animate={
                  noCount > 0 ? { x: noPos.x, y: noPos.y } : { x: 0, y: 0 }
                }
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNo}
              >
                {noText}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <motion.div
              className="text-7xl mb-6"
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 1.5 }}
            >
              💖
            </motion.div>

            <h2 className="font-heading text-4xl md:text-5xl font-bold text-rose-900 mb-4">
              Thank You, {herName}!
            </h2>

            <div className="w-16 h-0.5 bg-gradient-to-r from-rose-300 to-pink-400 mx-auto mb-8" />

            <p className="text-xl text-rose-700/80 max-w-lg mx-auto">
              You&apos;ve given me another chance, and I promise I won&apos;t
              waste it. I love you more than words can say. ❤️
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
