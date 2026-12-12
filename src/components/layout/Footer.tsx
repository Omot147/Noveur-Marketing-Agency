
import { Link } from "react-router-dom";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaTiktok,
  FaXTwitter,
} from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    name: "Instagram",
    icon: FaInstagram,
    url: "https://www.instagram.com/noveur_agency?jplx=enBxdnU1en1rc3Vu",
  },
  {
    name: "Facebook",
    icon: FaFacebookF,
    url: "https://www.facebook.com/share/1EKzUh4JbK/",
  },
  { name: "LinkedIn", icon: FaLinkedinIn, url: "https://www.linkedin.com/company/noveur-agency/" },
  { name: "TikTok", icon: FaTiktok, url: "https://vm.tiktok.com/zs95k3f3hyf7p-xxQw2/" },
  { name: "X", icon: FaXTwitter, url: "https://x.com/NoveurAgency" },
];

export default function Footer() {
  return (
    <footer
      id="welcome"
      className="border-t border-white/10 bg-[#101010] px-6 pb-8 pt-16 text-white lg:px-12"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-4">
          {/* BRAND */}
          <div className="lg:col-span-2">
            <Link to="/" aria-label="NOVEUR home">
              <img
                src="/images/noveur-logo.png"
                alt="NOVEUR Marketing Agency"
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/50">
              Creative thinking. Strategic direction. Digital experiences
              that help businesses move forward.
            </p>

            <a
              href="mailto:info.noveur@gmail.com"
              className="mt-6 inline-flex items-center gap-2 text-sm text-white transition-colors hover:text-[#f47721]"
            >
              info.noveur@gmail.com
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#f47721]">
              Explore
            </h3>

            <ul className="space-y-4 text-sm text-white/60">
              <li><Link className="hover:text-[#f47721]" to="/">Home</Link></li>
              <li><Link className="hover:text-[#f47721]" to="/about">About</Link></li>
              <li><Link className="hover:text-[#f47721]" to="/services">Services</Link></li>
              <li><Link className="hover:text-[#f47721]" to="/blog">Blog</Link></li>
              <li><Link className="hover:text-[#f47721]" to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* SOCIAL MEDIA */}
          <div>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#f47721]">
              Follow NOVEUR
            </h3>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ name, icon: Icon, url }) =>
                url ? (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit NOVEUR on ${name}`}
                    className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/65 transition-all duration-300 hover:border-[#f47721] hover:text-[#f47721]"
                  >
                    <Icon size={17} />
                  </a>
                ) : (
                  <span
                    key={name}
                    title={`${name} — coming soon`}
                    aria-label={`${name} — coming soon`}
                    className="flex h-11 w-11 items-center justify-center border border-white/15 text-white/35"
                  >
                    <Icon size={17} />
                  </span>
                )
              )}
            </div>

            <p className="mt-5 text-xs leading-6 text-white/35">
              Connect with NOVEUR on social media.
            </p>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col gap-4 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} NOVEUR Marketing Agency. All rights reserved.
          </p>

          <p>Designed to move businesses forward.</p>
        </div>
      </div>
    </footer>
  );
}
