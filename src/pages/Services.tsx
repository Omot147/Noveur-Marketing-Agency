
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Mail,
  Share2,
  Megaphone,
  PenTool,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Website Development & Design",
    description:
      "We create thoughtful, responsive websites that communicate your brand clearly, deliver a great user experience, and give your business a strong digital presence.",
    image: "/images/services/web-development.jpg",
    alt: "Modern website displayed on a desktop screen",
    icon: Globe,
    tags: ["Web Design", "Development", "Responsive Design"],
  },
  {
    number: "02",
    title: "Email Marketing",
    description:
      "We help brands communicate with their audiences through carefully planned email campaigns, engaging newsletters, and meaningful customer communication.",
    image: "/images/services/email-marketing.jpg",
    alt: "Email marketing campaign displayed on a laptop",
    icon: Mail,
    tags: ["Email Campaigns", "Newsletters", "Audience Engagement"],
  },
  {
    number: "03",
    title: "Social Media Management",
    description:
      "We help businesses maintain a consistent social presence through creative content, thoughtful planning, and audience-focused social media management.",
    image: "/images/services/social-media.jpg",
    alt: "Creative social media content production",
    icon: Share2,
    tags: ["Content Planning", "Social Strategy", "Management"],
  },
  {
    number: "04",
    title: "Ads & Campaigns",
    description:
      "We develop and manage digital advertising campaigns designed to help brands reach relevant audiences and communicate their offers effectively.",
    image: "/images/services/advertising.jpg",
    alt: "Digital advertising campaign creative displayed on a screen",
    icon: Megaphone,
    tags: ["Digital Advertising", "Campaign Strategy", "Promotion"],
  },
  {
    number: "05",
    title: "Blogs & Articles",
    description:
      "We create clear, engaging written content that helps brands share ideas, provide value to readers, and build a consistent voice online.",
    image: "/images/services/content-writing.jpg",
    alt: "Writer working on an article at a desk",
    icon: PenTool,
    tags: ["Blog Writing", "Articles", "Brand Content"],
  },
];

export default function Services() {
  return (
    <main className="min-h-screen bg-[#101010] text-white">
      {/* SERVICES HERO */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,rgba(244,119,33,0.13),transparent_50%)]" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-24 pt-40 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#f47721]">
              <span className="h-px w-10 bg-[#f47721]" />
              What We Do
            </p>

            <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-[92px]">
              Ideas deserve
              <br />
              <span className="text-[#f47721]">great execution.</span>
            </h1>

            <div className="mt-10 flex flex-col justify-between gap-8 border-t border-white/20 pt-8 md:flex-row md:items-end">
              <p className="max-w-xl text-base leading-8 text-white/60 md:text-lg">
                From building your digital presence to creating meaningful
                connections with your audience, we bring creative and digital
                solutions together to help your brand move forward.
              </p>

              <a
                href="#our-services"
                className="inline-flex shrink-0 items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#f47721]"
              >
                Explore our services
                <ArrowDown size={17} />
              </a>
            </div>
          </motion.div>
        </div>

        <span className="pointer-events-none absolute bottom-10 right-12 hidden text-[11px] uppercase tracking-[0.3em] text-white/30 lg:block">
          NOVEUR / SERVICES
        </span>
      </section>

      {/* SERVICES INTRODUCTION */}
      <section className="mx-auto grid max-w-[1440px] gap-8 px-6 py-24 lg:grid-cols-2 lg:px-12 lg:py-32">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
            Our Expertise
          </p>
          <h2 className="mt-6 max-w-xl text-4xl font-semibold leading-tight md:text-5xl">
            Everything your brand needs to move forward.
          </h2>
        </div>

        <div className="flex items-end">
          <p className="max-w-xl text-base leading-8 text-white/55">
            Every brand has a different story to tell. Our services bring
            together design, communication, content, and digital strategy
            to help businesses express that story consistently.
          </p>
        </div>
      </section>

      {/* SERVICE SHOWCASES */}
      <section id="our-services" className="border-t border-white/10">
        {services.map((service, index) => {
          const Icon = service.icon;
          const imageFirst = index % 2 === 0;

          return (
            <motion.article
              key={service.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              className="border-b border-white/10"
            >
              <div
                className={`mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-28 ${
                  !imageFirst ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                {/* IMAGE */}
                <div className="group relative min-h-[300px] overflow-hidden bg-[#191919] md:min-h-[440px]">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 transition-colors duration-500 group-hover:bg-black/0" />

                  <span className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center border border-white/30 bg-black/30 text-white backdrop-blur-sm">
                    <Icon size={21} strokeWidth={1.5} />
                  </span>

                  <span className="absolute bottom-6 right-6 text-sm font-medium tracking-widest text-white/80">
                    {service.number} / 05
                  </span>
                </div>

                {/* TEXT */}
                <div>
                  <p className="text-sm font-medium tracking-[0.2em] text-[#f47721]">
                    SERVICE {service.number}
                  </p>

                  <h3 className="mt-6 max-w-xl text-3xl font-semibold leading-tight md:text-5xl">
                    {service.title}
                  </h3>

                  <p className="mt-7 max-w-xl text-base leading-8 text-white/55">
                    {service.description}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-white/15 px-4 py-2 text-xs text-white/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="/contact"
                    className="mt-10 inline-flex items-center gap-3 border-b border-[#f47721] pb-3 text-sm font-semibold transition-colors hover:text-[#f47721]"
                  >
                    Discuss this service
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#f47721] px-6 py-24 text-black md:py-32">
        <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border border-black/10" />
        <div className="pointer-events-none absolute -right-8 -top-20 h-72 w-72 rounded-full border border-black/10" />

        <div className="relative mx-auto max-w-[1440px] lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-black/60">
            Have a project in mind?
          </p>

          <h2 className="mt-7 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl lg:text-7xl">
            Let's create something that moves your brand forward.
          </h2>

          <a
            href="/contact"
            className="mt-10 inline-flex items-center gap-4 bg-[#101010] px-7 py-5 text-sm font-semibold text-white transition-all hover:bg-white hover:text-black"
          >
            Start a Conversation
            <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
