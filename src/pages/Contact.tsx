
import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";

// Replace this with the client's real email before launch.
const contactEmail = "REPLACE_WITH_CLIENT_EMAIL";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (contactEmail === "REPLACE_WITH_CLIENT_EMAIL") {
      alert("Please add the agency's email address before using this form.");
      return;
    }

    const subject = encodeURIComponent(
      `Website enquiry from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="bg-[#101010] text-white">
      {/* HERO */}
      <section className="relative flex min-h-[75vh] items-end overflow-hidden px-6 pb-20 pt-40 lg:px-12 lg:pb-28">
        <div className="absolute inset-0">
          <img
            src="/images/contact/contact-hero.jpg"
            alt=""
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-black/50 to-black/35" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1280px]">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#f47721]">
              Contact Noveur
            </p>

            <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-8xl">
              Let's make
              <br />
              something <span className="text-[#f47721]">happen.</span>
            </h1>

            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-base leading-7 text-white/65">
                Have a project in mind or looking for a creative team to help
                your business grow? We'd love to hear from you.
              </p>

              <a
                href="#contact-form"
                className="inline-flex w-fit items-center gap-3 text-sm font-semibold transition-colors hover:text-[#f47721]"
              >
                Start a conversation
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30">
                  <ArrowDown size={18} />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT INTRO */}
      <section className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-2 lg:gap-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
              Get in touch
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Every great project starts with a conversation.
            </h2>

            <p className="mt-7 max-w-lg leading-8 text-white/55">
              Tell us what you're working on, what you want to achieve, and
              where you need support. Let's explore how we can bring your
              ideas to life.
            </p>

            <div className="mt-12 space-y-8 border-t border-white/10 pt-9">
              <div className="flex items-start gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 text-[#f47721]">
                  <Mail size={20} />
                </span>
                <div>
                  <p className="text-sm text-white/45">Email</p>
                  <p className="mt-2 text-base font-medium">
                    Agency email to be added
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 text-[#f47721]">
                  <Phone size={20} />
                </span>
                <div>
                  <p className="text-sm text-white/45">Phone</p>
                  <p className="mt-2 text-base font-medium">
                    Agency phone number to be added
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/15 text-[#f47721]">
                  <MapPin size={20} />
                </span>
                <div>
                  <p className="text-sm text-white/45">Location</p>
                  <p className="mt-2 text-base font-medium">
                    Location to be confirmed
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.div
            id="contact-form"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUp}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="bg-[#191919] p-7 sm:p-10 lg:p-12"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
              Send an enquiry
            </p>

            <h3 className="mt-4 text-3xl font-semibold">
              Tell us about your project.
            </h3>

            <form onSubmit={handleSubmit} className="mt-10 space-y-7">
              <div>
                <label
                  htmlFor="name"
                  className="mb-3 block text-sm text-white/65"
                >
                  Your name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({ ...formData, name: event.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full border-b border-white/20 bg-transparent px-0 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#f47721]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-3 block text-sm text-white/65"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({ ...formData, email: event.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full border-b border-white/20 bg-transparent px-0 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#f47721]"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="mb-3 block text-sm text-white/65"
                >
                  What do you need help with?
                </label>
                <select
                  id="service"
                  required
                  value={formData.service}
                  onChange={(event) =>
                    setFormData({ ...formData, service: event.target.value })
                  }
                  className="w-full border-b border-white/20 bg-[#191919] px-0 py-3 text-white/80 outline-none focus:border-[#f47721]"
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option value="Website Development & Design">
                    Website Development & Design
                  </option>
                  <option value="Email Marketing">Email Marketing</option>
                  <option value="Social Media Management">
                    Social Media Management
                  </option>
                  <option value="Ads & Campaigns">Ads & Campaigns</option>
                  <option value="Blogs & Articles">Blogs & Articles</option>
                  <option value="Other">Something else</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-3 block text-sm text-white/65"
                >
                  Tell us about your project
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(event) =>
                    setFormData({ ...formData, message: event.target.value })
                  }
                  placeholder="A little about your goals, ideas or challenges..."
                  className="w-full resize-none border-b border-white/20 bg-transparent px-0 py-3 text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#f47721]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 bg-[#f47721] px-7 py-5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black sm:w-auto"
              >
                Send enquiry
                <Send size={16} />
              </button>

              <p className="text-xs leading-6 text-white/35">
                Submitting this form opens your email application with your
                enquiry prepared. No information is stored on this website.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="border-t border-white/10 px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#f47721]">
              Your next chapter
            </p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
              Have an idea?
              <br />
              <span className="text-white/40">Let's give it direction.</span>
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex w-fit items-center gap-3 border-b border-[#f47721] pb-3 text-sm font-semibold transition-colors hover:text-[#f47721]"
          >
            Explore our services
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
