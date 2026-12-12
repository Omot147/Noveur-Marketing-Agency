
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[760px] items-center overflow-hidden bg-[#101010] md:min-h-screen"
    >
      {/* Responsive Background */}

      <div className="absolute inset-0 overflow-hidden">

        {/* Mobile and tablet: Image */}
        <img
          src="/images/home/hero-background.jpg"
          alt=""
          fetchPriority="high"
          className="block h-full w-full object-cover object-center lg:hidden"
        />

        {/* Laptop and desktop: Video */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="hidden h-full w-full object-cover object-center lg:block"
        >
          <source
            src="/videos/noveur-hero.mp4"
            type="video/mp4"
          />
        </video>

      </div>

      {/* Dark overlays */}
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-20 pt-36 lg:px-12 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#f47721] md:text-sm">
            <span className="h-px w-9 bg-[#f47721]" />
            NOVEUR Marketing Agency
          </p>

          <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[88px]">
            We turn bold
            <br />
            ideas into{" "}
            <span className="text-[#f47721]">impact.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            We help brands build their presence, connect with the right
            audience, and grow through thoughtful digital marketing
            and creative solutions.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-3 bg-[#f47721] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-white hover:text-black"
            >
              Explore Our Services <ArrowUpRight size={18} />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 border border-white/40 px-7 py-4 text-sm font-semibold text-white transition-all hover:border-[#f47721] hover:text-[#f47721]"
            >
              Discover NOVEUR
            </Link>
          </div>
        </motion.div>

        <div className="mt-20 flex items-center justify-between border-t border-white/20 pt-6">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/55 md:text-xs">
            Strategy. Creativity. Growth.
          </p>

          <a
            href="#welcome"
            className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-[#f47721]"
          >
            Scroll to explore <ArrowDown size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
