import React from "react";
import { Link } from "react-router-dom";

const footerLinks = [
  { label: "Seller", to: "/sellers" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "FAQ", to: "/faq" },
  { label: "Terms of Use", to: "/terms-of-use" },
];

const FooterLinksSection = () => (
  <nav
    aria-label="Footer pages"
    className="flex flex-col items-center justify-center gap-2"
  >
    {footerLinks.map(({ label, to }) => (
      <Link
        key={to}
        to={to}
        className="transition hover:text-primary"
      >
        {label}
      </Link>
    ))}
  </nav>
);

export default FooterLinksSection;
