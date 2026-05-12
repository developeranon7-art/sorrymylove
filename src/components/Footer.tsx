import { motion } from "framer-motion";

export default function Footer() {
  const herName = process.env.NEXT_PUBLIC_HER_NAME || "My Love";
  const myName = process.env.NEXT_PUBLIC_MY_NAME || "Vishal";

  return (
    <footer className="relative z-10 py-16 px-6">
      <div className="max-w-xl mx-auto text-center">
        <div className="w-24 h-0.5 bg-gradient-to-r from-rose-300 to-pink-400 mx-auto mb-8" />

        <motion.p
          className="font-heading text-2xl md:text-3xl italic text-rose-800 mb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          I love you, {herName}
        </motion.p>

        <motion.p
          className="text-rose-600/60 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        >
          Made with all my heart by {myName}
        </motion.p>

        <motion.div
          className="mt-6 text-rose-300 text-xs"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          viewport={{ once: true }}
        >
          {new Date().toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </motion.div>

        <motion.div
          className="mt-8 flex justify-center gap-1"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          viewport={{ once: true }}
        >
          {"Forever Yours".split("").map((char, i) => (
            <motion.span
              key={i}
              className="text-rose-400 text-sm inline-block"
              animate={{
                y: [0, -5, 0],
                color: ["#fb7185", "#f43f5e", "#fb7185"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </footer>
  );
}
