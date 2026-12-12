
import { motion } from "motion/react";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";

const featuredArticle = {
  category: "Brand Strategy",
  title: "What Is Branding? How to Build a Brand People Love",
  excerpt:
    "Discover why a strong brand goes beyond a logo or colour palette, and how positioning, personality, values and consistency shape the way people experience your business.",
  image: "/images/blog/featured-article.jpg",
  publisher: "HubSpot",
  readTime: "External guide",
  url: "https://blog.hubspot.com/marketing/branding",
};

const articles = [
  {
    category: "SEO & Web",
    title: "SEO Starter Guide: The Basics",
    excerpt:
      "Learn how search engines discover, understand and present your website, with practical guidance on making your content easier to find.",
    image: "/images/blog/article-1.jpg",
    publisher: "Google Search Central",
    readTime: "Official guide",
    url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
  },
  {
    category: "Social Media",
    title: "Social Media Marketing for Small Businesses",
    excerpt:
      "Explore practical ways to choose the right platforms, understand your audience, plan content and measure your social media performance.",
    image: "/images/blog/article-2.jpg",
    publisher: "Meta for Business",
    readTime: "Practical guide",
    url: "https://business.facebook.com/business/resources/mb-social-media-marketing",
  },
  {
    category: "Digital Marketing",
    title: "Measure Your Advertising Results",
    excerpt:
      "Understand how to measure campaign performance and choose the metrics that matter most to your advertising goals.",
    image: "/images/blog/article-3.jpg",
    publisher: "Google Ads Help",
    readTime: "Official guide",
    url: "https://support.google.com/google-ads/answer/6172626",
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
              Thoughts, insights and useful resources on creativity,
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
                Featured resource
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
                src={featuredArticle.image}
                alt="Brand strategy and identity"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f47721]">
                {featuredArticle.category}
              </p>

              <h3 className="text-3xl font-semibold leading-tight md:text-4xl">
                {featuredArticle.title}
              </h3>

              <p className="mt-6 leading-8 text-white/55">
                {featuredArticle.excerpt}
              </p>

              <div className="mt-9 flex items-center gap-2 text-sm text-white/45">
                <Clock3 size={15} />
                <span>{featuredArticle.readTime}</span>
                <span>·</span>
                <span>{featuredArticle.publisher}</span>
              </div>

              <a
                href={featuredArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-3 text-sm font-semibold text-[#f47721] transition-colors hover:text-white"
              >
                Read original article
                <ArrowUpRight size={18} />
              </a>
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
              Handpicked articles, expert insights and useful resources
              from across the digital marketing industry.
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

                <p className="mt-5 text-xs font-medium text-black/45">
                  Source: {article.publisher}
                </p>

                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#101010] transition-colors hover:text-[#f47721]"
                >
                  Read original article
                  <ArrowUpRight size={17} className="text-[#f47721]" />
                </a>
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
