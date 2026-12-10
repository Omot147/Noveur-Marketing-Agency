
import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

const articles = [
  {
    category: "Web Design",
    title: "Why Your Website Is More Than Just a Digital Address",
    excerpt:
      "A good website does more than look attractive. It communicates your value, builds trust and helps turn visitors into customers.",
    image: "/images/blog/article-1.jpg",
    readTime: "5 min read",
  },
  {
    category: "Social Media",
    title: "Creating a Social Media Presence That People Remember",
    excerpt:
      "Discover why consistency, creativity and a clear brand voice matter when building a recognisable online presence.",
    image: "/images/blog/article-2.jpg",
    readTime: "4 min read",
  },
  {
    category: "Digital Marketing",
    title: "Making Your Advertising Budget Work Smarter",
    excerpt:
      "A thoughtful campaign starts with understanding your audience, choosing the right channels and measuring what matters.",
    image: "/images/blog/article-3.jpg",
    readTime: "6 min read",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Blog() {
  return (
    <main className="bg-[#101010] text-white">

      {/* HERO */}
      <section className="relative flex min-h-[65vh] items-end overflow-hidden">
        <img
          src="/images/blog/blog-hero.jpg"
          alt="Creative workspace"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-20 pt-40 lg:px-12">
          <motion.div
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-[#f47721]">
              The NOVEUR Journal
            </p>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Ideas worth
              <br />
              <span className="text-[#f47721]">sharing.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/70 md:text-lg">
              Thoughts, insights and practical perspectives on creativity,
              technology and the ever-changing world of digital marketing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
                Editor's pick
              </p>
              <h2 className="text-3xl font-semibold md:text-4xl">
                Featured story
              </h2>
            </div>
            <span className="hidden text-sm text-white/40 sm:block">
              01 / Featured
            </span>
          </div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid overflow-hidden bg-[#191919] md:grid-cols-2"
          >
            <div className="min-h-[300px] overflow-hidden md:min-h-[480px]">
              <img
                src="/images/blog/featured-article.jpg"
                alt="Creative team planning a marketing strategy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f47721]">
                Brand Strategy
              </p>

              <h3 className="text-3xl font-semibold leading-tight md:text-4xl">
                Building a Brand That Stands Out in a Crowded Digital World
              </h3>

              <p className="mt-6 leading-8 text-white/55">
                Your brand is more than a logo or a colour palette. It is the
                experience people associate with your business. Explore the
                foundations of creating a brand people can recognise and trust.
              </p>

              <div className="mt-9 flex items-center gap-2 text-sm text-white/45">
                <Clock3 size={15} />
                <span>6 min read</span>
              </div>

              <div className="mt-8">
                <span className="inline-flex items-center gap-3 text-sm font-semibold text-[#f47721]">
                  Featured article
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* LATEST ARTICLES */}
      <section className="bg-[#f5f5f3] px-6 py-24 text-[#101010] lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
                Explore our thinking
              </p>
              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Latest articles.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-black/55">
              Useful ideas and perspectives to help you understand the
              opportunities shaping today's digital landscape.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article, index) => (
              <motion.article
                key={article.title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="mb-7 aspect-[4/3] overflow-hidden bg-[#e5e5e5]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#f47721]">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-black/45">
                    <Clock3 size={13} />
                    {article.readTime}
                  </span>
                </div>

                <h3 className="text-2xl font-semibold leading-snug">
                  {article.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-black/55">
                  {article.excerpt}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#101010]">
                  Article preview
                  <ArrowRight size={17} className="text-[#f47721]" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-[1280px] border-t border-white/15 pt-20">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
                Have an idea?
              </p>

              <h2 className="text-4xl font-semibold leading-tight md:text-6xl">
                Let's turn your
                <br />
                next idea into <span className="text-[#f47721]">impact.</span>
              </h2>
            </div>

            <Link
              to="/contact"
              className="inline-flex w-fit items-center gap-3 bg-[#f47721] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black"
            >
              Start a conversation
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
