import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";

/** Shared animation preset */
const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12 },
  }),
};

interface HeroProps {
  /** Технологические теги, отображаемые в Hero */
  tags?: string[];
}

const Hero: React.FC<HeroProps> = ({ tags = [] }) => (
  <section className="relative isolate flex flex-col items-center justify-center overflow-hidden py-32 text-center">
    {/* background gradient */}
    <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[var(--accent-color)]/20 via-transparent to-transparent" />

    {/* decorative sparkles */}
    <Sparkles
      className="pointer-events-none absolute -top-10 left-1/4 h-24 w-24 animate-pulse text-[var(--accent-color)]/30"
      style={{ filter: "blur(2px)" }}
    />
    <Sparkles
      className="pointer-events-none absolute -bottom-14 right-1/3 h-16 w-16 animate-pulse text-[var(--accent-color)]/20"
      style={{ filter: "blur(2px)" }}
    />

    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="font-orbitron text-5xl sm:text-6xl font-extrabold text-[var(--accent-color)]"
    >
      Добро пожаловать в Lory
    </motion.h1>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-[--neutral-darkgray]"
    >
      Откройте для себя инновационные решения, созданные с&nbsp;страстью и&nbsp;точностью.
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="mt-10 flex flex-wrap justify-center gap-4"
    >
      <Button asChild size="lg" className="flex items-center gap-2">
        <Link to="/about-us">
          Узнать о нас <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>

      {tags.length > 0 && (
        <div className="hidden flex-wrap items-center gap-2 sm:flex">
          {tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--accent-color)] px-3 py-1 text-xs text-[var(--accent-color)]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  </section>
);

export default Hero;