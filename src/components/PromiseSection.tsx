"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const promises = [
  {
    emoji: "👂",
    title: "I will listen",
    desc: "Without interrupting, without defending myself. Just listen and understand.",
  },
  {
    emoji: "📖",
    title: "I will learn",
    desc: "About your cycle, your body, your emotions. I'll educate myself so I can support you better.",
  },
  {
    emoji: "🤗",
    title: "I will show up",
    desc: "On the hard days when you're cramping, crying, or overwhelmed. I'll be there with tea and a warm hug.",
  },
  {
    emoji: "💬",
    title: "I will ask",
    desc: '"How are you feeling today?" — and actually mean it. Every single day.',
  },
  {
    emoji: "❤️",
    title: "I will love",
    desc: "All of you. Not just the easy parts. Every mood, every feeling, every version of you.",
  },
  {
    emoji: "🙏",
    title: "I will apologize",
    desc: "When I mess up. No excuses. No blame. Just a sincere sorry and a real effort to do better.",
  },
];

function PromiseCard({
  item,
  index,
}: {
  item: (typeof promises)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="group perspective-1000"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="bg-gradient-to-br from-white to-rose-50 rounded-2xl p-6 shadow-lg shadow-rose-200/40 border border-rose-100 h-full transition-all duration-300 hover:shadow-xl hover:shadow-rose-300/30 hover:-translate-y-1">
        <div className="text-3xl mb-4">{item.emoji}</div>
        <h3 className="font-heading text-xl font-semibold text-rose-800 mb-2">
          {item.title}
        </h3>
        <p className="text-sm text-rose-700/70 leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  );
}

export default function PromiseSection() {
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
            I Promise You
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-rose-300 to-pink-400 mx-auto mb-6" />
          <p className="text-lg text-rose-700/80 max-w-xl mx-auto">
            These aren&apos;t just words. These are promises I&apos;ll work
            every day to keep.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promises.map((item, index) => (
            <PromiseCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
