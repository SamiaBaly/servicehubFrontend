
import Link from "next/link";
import {
  Wrench,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About Us", href: "/about" },
  { name: "Become a Provider", href: "/register" },
];

const supportLinks = [
  { name: "Contact Us", href: "/contact" },
  { name: "FAQs", href: "/faq" },
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms & Conditions", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-base-300 bg-base-200 text-base-content">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand Section */}
        <div>
          <Link href="/" className="mb-5 inline-flex items-center gap-2">
            <div className="rounded-xl bg-primary p-2.5 text-primary-content">
              <Wrench size={23} />
            </div>

            <span className="text-2xl font-bold">
              Service<span className="text-primary">Hub</span>
            </span>
          </Link>

          <p className="max-w-xs text-sm leading-7 text-base-content/70">
            Find trusted local professionals and book reliable services
            easily with ServiceHub. Your trusted partner for everyday
            services.
          </p>

          {/* Social Links */}

          {/* Social Icons */}

          {/* Social Links */}
          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-base-300 bg-base-100 transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-content"
            >
              <FaFacebookF size={17} />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-base-300 bg-base-100 transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-content"
            >
              <FaInstagram size={18} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-base-300 bg-base-100 transition-all duration-200 hover:border-primary hover:bg-primary hover:text-primary-content"
            >
              <FaLinkedinIn size={17} />
            </a>
          </div>
</div>


        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Quick Links
          </h3>

          <ul className="space-y-4 text-sm text-base-content/70">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <ArrowRight size={14} />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Support
          </h3>

          <ul className="space-y-4 text-sm text-base-content/70">
            {supportLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-2 transition-colors hover:text-primary"
                >
                  <ArrowRight size={14} />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-5 text-lg font-bold">
            Contact Information
          </h3>

          <ul className="space-y-5 text-sm text-base-content/70">

            <li className="flex items-start gap-3">
              <Mail size={19} className="mt-0.5 shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-base-content">
                  Email Us
                </p>
                <p>support@servicehub.com</p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Phone size={19} className="mt-0.5 shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-base-content">
                  Call Us
                </p>
                <p>+880 1700-000000</p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <MapPin size={19} className="mt-0.5 shrink-0 text-primary" />
              <div>
                <p className="font-semibold text-base-content">
                  Location
                </p>
                <p>Bangladesh</p>
              </div>
            </li>

          </ul>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-base-300 bg-base-100">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-center text-sm text-base-content/60 md:flex-row">

          <p>
            © 2026 ServiceHub. All rights reserved.
          </p>

          <p>
            Made with <span className="text-error">♥</span> for better local services.
          </p>

        </div>
      </div>

    </footer>
  );
}
