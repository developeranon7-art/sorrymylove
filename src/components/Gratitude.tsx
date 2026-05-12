"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const gratitudes = [
  {
    icon: "🌸",
    title: "Your Kindness",
    desc: "For the way you care about everyone around you, even when you're hurting inside.",
  },
  {
    icon: "✨",
    title: "Your Strength",
    desc: "For how strong you are through everything — periods, mood swings, life. You're a warrior.",
  },
  {
    icon: "💕",
    title: "Your Love",
    desc: "For loving me even when I don't deserve it. Your heart is the most generous I know.",
  },
  {
    icon: "🌙",
    title: "Your Vulnerability",
    desc: "For trusting me with your tears and your fears. I never want to break that trust again.",
  },
  {
    icon: "🔥",
    title: "Your Passion",
    desc: "For how deeply you feel everything. Your emotions aren't a burden — they're beautiful.",
  },
  {
    icon: "🌟",
    title: "You, Just You",
    desc: "For being exactly who you are. Every version of you — happy, sad, angry, tired — is worthy of love.",
  },
];

function GratitudeCard({
  item,
  index,
}: {
  item: (typeof gratitudes)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg shadow-rose-200/50 border border-rose-100"
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <div className="text-3xl mb-3">{item.icon}</div>
      <h3 className="font-heading text-lg font-semibold text-rose-800 mb-2">
        {item.title}
      </h3>
      <p className="text-sm text-rose-700/70 leading-relaxed">{item.desc}</p>
    </motion.div>
  );
}

export default function Gratitude() {
  const herName = process.env.NEXT_PUBLIC_HER_NAME || "My Love";
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="relative z-10 py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-rose-900 mb-4">
            What I&apos;m Grateful For
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-rose-300 to-pink-400 mx-auto mb-6" />
          <p className="text-lg text-rose-700/80 max-w-xl mx-auto">
            {herName}, there are so many things about you that I take for
            granted. I want to change that.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gratitudes.map((item, index) => (
            <GratitudeCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
