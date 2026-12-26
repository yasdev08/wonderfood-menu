"use client";

import { motion } from "framer-motion";

export function Hero() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 16,
      },
    },
  };

  return (
    <div className="text-primary-foreground overflow-hidden">
      {/* Clear window on the lit sign of the facade behind the page */}
      <div
        aria-hidden="true"
        className="h-[max(25lvh_-_1.9rem,min(29vw,52lvh))] bg-gradient-to-b from-transparent from-60% to-primary/[0.88]"
      />
      <div className="bg-primary/[0.88] pt-2 pb-10 md:pb-14">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-4 text-center"
        >
          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight text-balance"
          >
            Goûtez la magie de
            <br className="md:hidden" />{" "}
            <span className="text-accent">Wonder Food&apos;s Maraval</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-balance max-w-2xl mx-auto mb-6 md:mb-8"
          >
            Crêpes, gaufres, tiramisu et boissons signature préparés avec
            passion à Maraval.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={() => scrollToSection("menu")}
              className="px-8 py-3 whitespace-nowrap bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg hover:shadow-accent/20"
            >
              Voir le menu
            </button>
            <button
              onClick={() => scrollToSection("footer")}
              className="px-8 py-3 whitespace-nowrap border-2 border-accent text-accent font-semibold rounded-lg hover:bg-accent/10 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              En savoir plus
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
