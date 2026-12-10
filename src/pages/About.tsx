
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Lightbulb,
  Target,
  Eye,
  Compass,
  Layers,
  HeartHandshake,
} from "lucide-react";

const values = [
  {
    number: "01",
    title: "Creativity",
    description:
      "We approach every project with fresh ideas and thoughtful creative direction.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Purpose",
    description:
      "We believe every digital experience should have a clear purpose and direction.",
    icon: Target,
  },
  {
    number: "03",
    title: "Consistency",
    description:
      "We value clear communication and a consistent approach to every brand we work with.",
    icon: Layers,
  },
  {
    number: "04",
    title: "Collaboration",
    description:
      "We believe the best ideas grow through listening, sharing, and working together.",
    icon: HeartHandshake,
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-[#101010] text-white">
      {/* HERO */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden">
        <img
          src="/images/about/about-hero.jpg"
          alt="Creative workspace representing NOVEUR"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/20" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-20 pt-40 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#f47721]">
              <span className="h-px w-10 bg-[#f47721]" />
              Get to Know Us
            </p>

            <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-[92px]">
              More than ideas.
              <br />
              <span className="text-[#f47721]">A creative direction.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/70 md:text-lg">
              We bring creativity and digital solutions together to help
              businesses communicate their value, build their presence,
              and connect with the people who matter.
            </p>
          </motion.div>
        </div>

        <span className="absolute bottom-10 right-12 hidden text-xs uppercase tracking-[0.3em] text-white/50 lg:block">
          NOVEUR / ABOUT
        </span>
      </section>

      {/* WHO WE ARE */}
      <section className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:gap-24 lg:px-12 lg:py-32">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
            Who We Are
          </p>

          <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
            We believe every brand has a story worth telling.
          </h2>

          <div className="mt-8 space-y-5 text-base leading-8 text-white/55">
            <p>
              NOVEUR is a marketing agency focused on helping businesses
              develop their digital presence through creative thinking,
              thoughtful communication, and digital solutions.
            </p>

            <p>
              From website experiences and social media to email campaigns,
              advertising, and written content, we bring different parts
              of the digital journey together under one direction.
            </p>
          </div>
        </div>

        <div className="group relative min-h-[400px] overflow-hidden bg-[#191919] md:min-h-[520px]">
          <img
            src="/images/about/our-story.jpg"
            alt="Creative team collaborating on ideas"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/15" />
          <span className="absolute bottom-6 left-6 text-xs uppercase tracking-[0.2em] text-white/80">
            Creativity meets strategy.
          </span>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="border-y border-white/10 bg-[#191919]">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-24 lg:grid-cols-2 lg:gap-24 lg:px-12 lg:py-28">
          <div>
            <div className="mb-7 flex h-14 w-14 items-center justify-center border border-[#f47721]/40 text-[#f47721]">
              <Target size={25} strokeWidth={1.5} />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
              Our Mission
            </p>

            <h2 className="mt-5 max-w-lg text-3xl font-semibold leading-tight md:text-4xl">
              To help brands communicate better and build meaningful
              digital experiences.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-white/50">
              We aim to bring together creative ideas and practical digital
              solutions that help businesses express their identity and
              engage their audiences.
            </p>
          </div>

          <div>
            <div className="mb-7 flex h-14 w-14 items-center justify-center border border-[#f47721]/40 text-[#f47721]">
              <Eye size={25} strokeWidth={1.5} />
            </div>

            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
              Our Vision
            </p>

            <h2 className="mt-5 max-w-lg text-3xl font-semibold leading-tight md:text-4xl">
              To become a trusted creative partner for brands navigating
              the digital world.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-white/50">
              We envision a future where businesses of different sizes
              can access thoughtful creativity, effective communication,
              and quality digital experiences.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="mx-auto grid max-w-[1440px] items-center gap-14 px-6 py-24 lg:grid-cols-2 lg:gap-24 lg:px-12 lg:py-32">
        <div className="group relative min-h-[380px] overflow-hidden bg-[#191919] md:min-h-[470px]">
          <img
            src="/images/about/our-approach.jpg"
            alt="Creative planning and digital strategy"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
            <Compass size={17} />
            Our Approach
          </p>

          <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
            Thoughtful work. Clear direction. Creative solutions.
          </h2>

          <p className="mt-7 leading-8 text-white/55">
            We start by understanding what a brand wants to communicate
            and who it wants to reach. From there, we consider the right
            combination of creative and digital services to bring that
            direction to life.
          </p>

          <p className="mt-5 leading-8 text-white/55">
            Our approach is built around understanding, collaboration,
            and creating work with a clear purpose.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section className="border-t border-white/10 bg-[#191919]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12 lg:py-32">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
              What Guides Us
            </p>

            <h2 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
              The values behind our work.
            </h2>

            <p className="mt-6 leading-8 text-white/50">
              The way we think, create, and collaborate is guided by
              principles that shape every project.
            </p>
          </div>

          <div className="mt-16 grid gap-0 border-l border-t border-white/10 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <motion.div
                  key={value.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="border-b border-r border-white/10 p-8 transition-colors duration-300 hover:bg-white/[0.03] md:p-12"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm tracking-widest text-[#f47721]">
                      {value.number}
                    </span>
                    <Icon size={25} className="text-[#f47721]" strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-10 text-2xl font-semibold">
                    {value.title}
                  </h3>

                  <p className="mt-4 max-w-sm leading-7 text-white/50">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#f47721] px-6 py-24 text-black md:py-32">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-black/10" />

        <div className="relative mx-auto max-w-[1440px] lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-black/60">
            Let's Work Together
          </p>

          <h2 className="mt-7 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl lg:text-7xl">
            Have a vision? Let's give it direction.
          </h2>

          <a
            href="/contact"
            className="mt-10 inline-flex items-center gap-4 bg-[#101010] px-7 py-5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
          >
            Start a Conversation
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
