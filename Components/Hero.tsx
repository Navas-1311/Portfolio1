"use client";

import { motion } from "framer-motion";
import ResumeModal from "./ResumeModal";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-black" />

      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <div className="mt-10 flex flex-wrap justify-center gap-4">

<ResumeModal />
  
</div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-purple-400 font-medium mb-4"
        >
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-8xl font-bold gradient-text"
        >
          Mohammed Navas
          <br />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-zinc-400 text-xl max-w-3xl mx-auto"
        >
          Aspiring Software Developer
        </motion.p>

      </div>
      
    </section>
  );
}