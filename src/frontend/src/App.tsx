import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  useGetAllGalaxies,
  useGetAllPlanets,
  useGetAllSpaceFacts,
  useGetAllStars,
} from "./hooks/useQueries";

/* ────────────────────────────────────────────
   Helpers
─────────────────────────────────────────────── */
const PLANET_EMOJIS: Record<string, string> = {
  Terrestrial: "🌍",
  "Gas Giant": "🪐",
  "Ice Giant": "❄️",
  "Dwarf Planet": "🔮",
};
const getPlanetEmoji = (type: string) => PLANET_EMOJIS[type] ?? "🪐";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: "easeOut" as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ────────────────────────────────────────────
   Navbar
─────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Planets", id: "planets" },
    { label: "Stars", id: "stars" },
    { label: "Galaxies", id: "galaxies" },
    { label: "Space Facts", id: "space-facts" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2 group focus-visible:outline-none"
          aria-label="Go to home"
        >
          <span className="text-2xl" aria-hidden="true">
            🌌
          </span>
          <span className="font-display font-bold text-lg tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
            Informative Sandhu
          </span>
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => scrollTo(link.id)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="text-xl">{menuOpen ? "✕" : "☰"}</span>
        </button>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden"
          >
            <ul className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="w-full text-left px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ────────────────────────────────────────────
   Hero Section
─────────────────────────────────────────────── */
function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const heroButtons = [
    { label: "Planets", icon: "🪐", id: "planets" },
    { label: "Stars", icon: "⭐", id: "stars" },
    { label: "Galaxies", icon: "🌀", id: "galaxies" },
    { label: "Space Facts", icon: "🔭", id: "space-facts" },
  ];

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <img
          src="/assets/generated/universe-hero.dim_1600x700.jpg"
          alt="Deep space universe panorama"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background" />
      </motion.div>

      {/* Star particles */}
      <div
        className="absolute inset-0 starfield-bg pointer-events-none"
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-24"
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-center gap-6"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3">
            <span className="text-5xl animate-float" aria-hidden="true">
              🌌
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display font-black text-5xl sm:text-6xl md:text-8xl leading-none tracking-tight text-foreground glow-teal"
          >
            Informative Sandhu
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-display font-medium text-2xl sm:text-3xl md:text-4xl text-primary glow-teal"
          >
            Explore the Universe
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed"
          >
            Discover the wonders of space, from the planets in our solar system
            to stars scattered across constellations, distant galaxies, and
            mind-bending facts about the cosmos.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center gap-3 mt-2"
          >
            {heroButtons.map(({ label, icon, id }) => (
              <button
                key={id}
                type="button"
                onClick={() =>
                  document
                    .getElementById(id)
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 hover:border-primary/60 transition-all duration-300 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span aria-hidden="true">{icon}</span>
                {label}
              </button>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase font-medium">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 1.5,
            ease: "easeInOut",
          }}
          className="w-0.5 h-8 bg-gradient-to-b from-primary/60 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}

/* ────────────────────────────────────────────
   Section Header
─────────────────────────────────────────────── */
function SectionHeader({
  icon,
  title,
  subtitle,
  color = "teal",
}: {
  icon: string;
  title: string;
  subtitle: string;
  color?: "teal" | "gold" | "purple";
}) {
  const glowClass = color === "gold" ? "glow-gold" : "glow-teal";
  const textColorClass =
    color === "gold"
      ? "text-accent"
      : color === "purple"
        ? "text-chart-3"
        : "text-primary";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerContainer}
      className="text-center mb-12 md:mb-16"
    >
      <motion.div
        variants={fadeUp}
        className="text-5xl mb-4"
        aria-hidden="true"
      >
        {icon}
      </motion.div>
      <motion.h2
        variants={fadeUp}
        className={`font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight ${textColorClass} ${glowClass}`}
      >
        {title}
      </motion.h2>
      <motion.p
        variants={fadeUp}
        className="mt-3 text-muted-foreground text-lg max-w-xl mx-auto"
      >
        {subtitle}
      </motion.p>
      <motion.div
        variants={fadeUp}
        className="cosmic-divider mt-8 max-w-2xl mx-auto"
      />
    </motion.div>
  );
}

/* ────────────────────────────────────────────
   Loading Skeleton Cards
─────────────────────────────────────────────── */
const SKELETON_KEYS_6 = ["s1", "s2", "s3", "s4", "s5", "s6"];
const SKELETON_KEYS_9 = ["s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9"];

function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 flex flex-col gap-4">
      <Skeleton className="h-8 w-2/3 bg-muted" />
      <Skeleton className="h-4 w-1/3 bg-muted" />
      <Skeleton className="h-20 w-full bg-muted" />
      <Skeleton className="h-4 w-1/2 bg-muted" />
    </div>
  );
}

/* ────────────────────────────────────────────
   Planets Section
─────────────────────────────────────────────── */
function PlanetsSection() {
  const { data: planets, isLoading, isError } = useGetAllPlanets();

  return (
    <section
      id="planets"
      className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto"
    >
      <SectionHeader
        icon="🪐"
        title="Planets"
        subtitle="Our solar system's celestial bodies — from rocky worlds to gas giants"
        color="teal"
      />

      {isError && (
        <p className="text-center text-destructive" role="alert">
          Failed to load planets. Please try again later.
        </p>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {SKELETON_KEYS_6.map((k) => (
            <CardSkeleton key={k} />
          ))}
        </div>
      ) : (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {(planets ?? []).map((planet, i) => (
            <motion.article
              key={planet.name}
              variants={fadeUp}
              custom={i}
              className="group rounded-2xl border border-border bg-card p-6 card-glow hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4"
              aria-label={`Planet: ${planet.name}`}
            >
              {/* Header */}
              <div className="flex items-start gap-3">
                <span
                  className="text-4xl flex-shrink-0 group-hover:animate-float"
                  aria-hidden="true"
                >
                  {getPlanetEmoji(planet.planetType)}
                </span>
                <div>
                  <h3 className="font-display font-bold text-xl text-foreground">
                    {planet.name}
                  </h3>
                  <Badge className="mt-1 bg-primary/10 text-primary border-primary/20 text-xs">
                    {planet.planetType}
                  </Badge>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-muted p-3">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-1">
                    Distance from Sun
                  </p>
                  <p className="font-display font-bold text-primary text-sm">
                    {planet.distanceFromSun.toFixed(2)} AU
                  </p>
                </div>
                <div className="rounded-xl bg-muted p-3">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-1">
                    Moons
                  </p>
                  <p className="font-display font-bold text-accent text-sm">
                    {planet.numberOfMoons.toString()}
                  </p>
                </div>
              </div>

              {/* Facts */}
              {planet.facts.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-2">
                    Key Facts
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {planet.facts.slice(0, 3).map((fact) => (
                      <li
                        key={fact}
                        className="flex items-start gap-2 text-sm text-foreground/80"
                      >
                        <span
                          className="text-primary mt-0.5 flex-shrink-0"
                          aria-hidden="true"
                        >
                          ›
                        </span>
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.article>
          ))}
        </motion.div>
      )}
    </section>
  );
}

/* ────────────────────────────────────────────
   Stars Section
─────────────────────────────────────────────── */
function StarsSection() {
  const { data: stars, isLoading, isError } = useGetAllStars();

  return (
    <section
      id="stars"
      className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto"
    >
      <SectionHeader
        icon="⭐"
        title="Stars"
        subtitle="Brilliant suns scattered across constellations, each with its own story"
        color="gold"
      />

      {isError && (
        <p className="text-center text-destructive" role="alert">
          Failed to load stars. Please try again later.
        </p>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {SKELETON_KEYS_6.map((k) => (
            <CardSkeleton key={k} />
          ))}
        </div>
      ) : (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {(stars ?? []).map((star, i) => (
            <motion.article
              key={star.name}
              variants={fadeUp}
              custom={i}
              className="group rounded-2xl border border-border bg-card p-6 card-glow-gold hover:border-accent/40 transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4"
              aria-label={`Star: ${star.name}`}
            >
              {/* Header */}
              <div className="flex items-start gap-3">
                <span
                  className="text-4xl flex-shrink-0 group-hover:animate-twinkle"
                  aria-hidden="true"
                >
                  ⭐
                </span>
                <div>
                  <h3 className="font-display font-bold text-xl text-foreground">
                    {star.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    <span className="text-accent">✦</span> {star.constellation}
                  </p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-muted p-3">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-1">
                    Distance
                  </p>
                  <p className="font-display font-bold text-accent text-sm">
                    {star.distanceLightYears.toLocaleString()} ly
                  </p>
                </div>
                <div className="rounded-xl bg-muted p-3">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-1">
                    Size
                  </p>
                  <p className="font-display font-bold text-primary text-sm line-clamp-2">
                    {star.sizeDescription}
                  </p>
                </div>
              </div>

              {/* Fun fact */}
              <div className="rounded-xl bg-accent/5 border border-accent/10 p-3">
                <p className="text-xs text-accent uppercase tracking-wide font-medium mb-1.5">
                  🌟 Fun Fact
                </p>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {star.funFact}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      )}
    </section>
  );
}

/* ────────────────────────────────────────────
   Galaxies Section
─────────────────────────────────────────────── */
function GalaxiesSection() {
  const { data: galaxies, isLoading, isError } = useGetAllGalaxies();

  const getGalaxyEmoji = (type: string) => {
    const lower = type.toLowerCase();
    if (lower.includes("spiral")) return "🌀";
    if (lower.includes("elliptical")) return "🔵";
    if (lower.includes("irregular")) return "💫";
    if (lower.includes("lenticular")) return "🔮";
    return "🌌";
  };

  return (
    <section
      id="galaxies"
      className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto"
    >
      <SectionHeader
        icon="🌀"
        title="Galaxies"
        subtitle="Vast island universes spanning billions of light-years away"
        color="purple"
      />

      {isError && (
        <p className="text-center text-destructive" role="alert">
          Failed to load galaxies. Please try again later.
        </p>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {SKELETON_KEYS_6.map((k) => (
            <CardSkeleton key={k} />
          ))}
        </div>
      ) : (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {(galaxies ?? []).map((galaxy, i) => (
            <motion.article
              key={galaxy.name}
              variants={fadeUp}
              custom={i}
              className="group rounded-2xl border border-border bg-card p-6 card-glow-purple hover:border-chart-3/40 transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4"
              aria-label={`Galaxy: ${galaxy.name}`}
            >
              {/* Header */}
              <div className="flex items-start gap-3">
                <span
                  className="text-4xl flex-shrink-0 group-hover:animate-float"
                  aria-hidden="true"
                >
                  {getGalaxyEmoji(galaxy.galaxyType)}
                </span>
                <div>
                  <h3 className="font-display font-bold text-xl text-foreground">
                    {galaxy.name}
                  </h3>
                  <Badge className="mt-1 bg-chart-3/10 text-chart-3 border-chart-3/20 text-xs">
                    {galaxy.galaxyType}
                  </Badge>
                </div>
              </div>

              {/* Distance */}
              <div className="rounded-xl bg-muted p-3">
                <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-1">
                  Distance from Earth
                </p>
                <p className="font-display font-bold text-chart-3 text-lg">
                  {galaxy.distanceMillionsLightYears.toFixed(2)}
                  <span className="text-sm font-normal text-muted-foreground ml-1">
                    million light-years
                  </span>
                </p>
              </div>

              {/* Description */}
              <p className="text-sm text-foreground/75 leading-relaxed">
                {galaxy.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      )}
    </section>
  );
}

/* ────────────────────────────────────────────
   Space Facts Section
─────────────────────────────────────────────── */
const FACT_ICONS = ["🔭", "☄️", "🌠", "💡", "🛸", "🌟", "🪐", "🌊", "⚡", "🔥"];

function SpaceFactsSection() {
  const { data: facts, isLoading, isError } = useGetAllSpaceFacts();

  return (
    <section
      id="space-facts"
      className="py-20 md:py-28 px-4 sm:px-6 max-w-7xl mx-auto"
    >
      <SectionHeader
        icon="🔭"
        title="Space Facts"
        subtitle="Mind-bending truths about the universe that will expand your perspective"
        color="teal"
      />

      {isError && (
        <p className="text-center text-destructive" role="alert">
          Failed to load space facts. Please try again later.
        </p>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {SKELETON_KEYS_9.map((k) => (
            <div
              key={k}
              className="rounded-2xl border border-border bg-card p-5 flex gap-4"
            >
              <Skeleton className="h-12 w-12 rounded-xl bg-muted flex-shrink-0" />
              <div className="flex-1 flex flex-col gap-2">
                <Skeleton className="h-4 w-full bg-muted" />
                <Skeleton className="h-4 w-3/4 bg-muted" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {(facts ?? []).map((fact, i) => (
            <motion.div
              // biome-ignore lint/suspicious/noArrayIndexKey: facts are strings without stable IDs
              key={i}
              variants={fadeUp}
              custom={i}
              className="group rounded-2xl border border-border bg-card p-5 card-glow hover:border-primary/30 transition-all duration-300 hover:-translate-y-0.5 flex gap-4 items-start"
            >
              {/* Icon */}
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                <span className="text-xl" aria-hidden="true">
                  {FACT_ICONS[i % FACT_ICONS.length]}
                </span>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-display font-bold text-xs text-primary uppercase tracking-widest">
                    Fact #{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="text-sm text-foreground/85 leading-relaxed">
                  {fact}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
}

/* ────────────────────────────────────────────
   Footer
─────────────────────────────────────────────── */
const FOOTER_LINKS = [
  { label: "Planets", id: "planets" },
  { label: "Stars", id: "stars" },
  { label: "Galaxies", id: "galaxies" },
  { label: "Space Facts", id: "space-facts" },
];

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 flex flex-col items-center gap-6 text-center">
        <div className="cosmic-divider w-full max-w-md" aria-hidden="true" />

        <div className="flex items-center gap-2">
          <span className="text-3xl" aria-hidden="true">
            🌌
          </span>
          <span className="font-display font-bold text-xl text-foreground">
            Informative Sandhu
          </span>
        </div>

        <p className="text-sm text-muted-foreground max-w-md">
          Your guide to the cosmos — exploring the universe one discovery at a
          time.
        </p>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
          {FOOTER_LINKS.map(({ label, id }) => (
            <button
              key={id}
              type="button"
              onClick={() =>
                document
                  .getElementById(id)
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="cosmic-divider w-full max-w-md" aria-hidden="true" />

        <p className="text-xs text-muted-foreground">
          © {year} Informative Sandhu. Built with{" "}
          <span className="text-destructive" aria-label="love">
            ♥
          </span>{" "}
          using{" "}
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

/* ────────────────────────────────────────────
   App
─────────────────────────────────────────────── */
export default function App() {
  return (
    <div className="min-h-screen font-body">
      <Navbar />
      <main>
        <HeroSection />

        <div
          className="cosmic-divider max-w-4xl mx-auto my-4"
          aria-hidden="true"
        />
        <PlanetsSection />

        <div
          className="cosmic-divider max-w-4xl mx-auto my-4"
          aria-hidden="true"
        />
        <StarsSection />

        <div
          className="cosmic-divider max-w-4xl mx-auto my-4"
          aria-hidden="true"
        />
        <GalaxiesSection />

        <div
          className="cosmic-divider max-w-4xl mx-auto my-4"
          aria-hidden="true"
        />
        <SpaceFactsSection />
      </main>
      <Footer />
    </div>
  );
}
