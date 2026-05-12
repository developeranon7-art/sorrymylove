"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const letter = `I've been thinking a lot about what I put you through.

When you're on your period, when your hormones are all over the place, when your body is fighting battles I can't even begin to understand — you need me to be there. You need me to listen, to hold you, to bring you chocolate and just sit with you. Not to lecture. Not to get defensive. Not to make it about me.

And I failed at that. I was insensitive. I didn't try to understand what you were going through. Instead of being your safe space, I made you feel like your feelings were too much.

They're not too much. You're not too much.

Your mood swings aren't a flaw — they're part of being human, and they're part of being you. And I love ALL of you. The happy you, the sad you, the angry you, the tired you, the you that cries at commercials, the you that needs extra love some days.

I'm sorry for every time I made you feel alone in your pain. I'm sorry for every eye roll, every sigh, every dismissive word. I was wrong. I see that now.

From now on, I want to be better. I want to learn your cycle, understand your body, and show up for you the way you deserve. You've shown me nothing but love, and I want to give that back to you tenfold.

You are the best thing that ever happened to me, and I will spend every day trying to be worthy of you.

Forever yours.`;

export default function LoveLetter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);

  const myName = process.env.NEXT_PUBLIC_MY_NAME || "Vishal";

  useEffect(() => {
    if (!isInView || started) return;
    setStarted(true);

    let index = 0;
    const text = letter;

    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        setDone(true);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [isInView, started]);

  useEffect(() => {
    if (done) {
      const timeout = setTimeout(() => setShowCursor(false), 1000);
      return () => clearTimeout(timeout);
    }
  }, [done]);

  return (
    <section className="relative z-10 py-24 px-6">
      <div className="max-3xl mx-auto" ref={ref}>
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-rose-900 mb-4">
            My Heartfelt Letter
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-rose-300 to-pink-400 mx-auto" />
        </motion.div>

        <motion.div
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl shadow-rose-200/40 border border-rose-100 max-w-2xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="font-heading text-6xl text-rose-300 mb-4 leading-none">
            &ldquo;
          </div>
          <div className="text-base md:text-lg text-rose-900/80 leading-relaxed whitespace-pre-line font-body">
            {displayedText}
            {showCursor && (
              <span className="inline-block w-0.5 h-5 bg-rose-400 ml-0.5 animate-pulse" />
            )}
          </div>
          <div className="font-heading text-6xl text-rose-300 mt-4 leading-none text-right">
            &rdquo;
          </div>
          {done && (
            <motion.div
              className="text-right mt-8 font-heading text-rose-700 italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              — {myName}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
