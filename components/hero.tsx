"use client";

import Image from "next/image";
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

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8, y: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 120,
        damping: 14,
      },
    },
  };

  return (
    <div className="bg-gradient-to-b from-primary via-primary/95 to-primary/90 text-primary-foreground pb-12 md:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto md:px-4 md:grid md:grid-cols-2 md:items-center md:gap-10">
        {/* The real shop front: full width on phones, a framed photo beside the text on larger screens */}
        <div className="relative mt-4 aspect-[9/4] md:mt-0 md:order-2 md:aspect-[4/3] md:overflow-hidden md:rounded-2xl md:border md:border-accent/30 md:shadow-2xl">
          <Image
            src="/images/facade.jpg"
            alt="La façade de Wonder Food's Maraval, avec son enseigne lumineuse"
            fill
            preload
            sizes="(min-width: 1280px) 604px, (min-width: 768px) 48vw, 100vw"
            className="object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-primary to-transparent md:hidden"
          />
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative px-4 text-center md:px-0 md:text-left"
        >
          <motion.div
            variants={badgeVariants}
            className="hidden md:inline-block mb-6 px-4 py-2 bg-accent/20 rounded-full text-accent text-sm font-semibold"
          >
            Desserts premium & boissons
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 tracking-tight text-balance"
          >
            Goûtez la magie de
            <br />
            <span className="text-accent">Wonder Food&apos;s Maraval</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-primary-foreground/80 max-w-2xl mx-auto md:mx-0 mb-6 md:mb-8"
          >
            Crêpes, gaufres, tiramisu et boissons signature préparés avec
            passion à Maraval.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <button
              onClick={() => scrollToSection("menu")}
              className="px-8 md:px-5 lg:px-8 py-3 whitespace-nowrap bg-accent text-primary font-semibold rounded-lg hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg hover:shadow-accent/20"
            >
              Voir le menu
            </button>
            <button
              onClick={() => scrollToSection("footer")}
              className="px-8 md:px-5 lg:px-8 py-3 whitespace-nowrap border-2 border-accent text-accent font-semibold rounded-lg hover:bg-accent/10 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              En savoir plus
            </button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
