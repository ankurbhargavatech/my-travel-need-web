import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

const socialNetworks = [
  { label: "Facebook", Icon: FaFacebookF },
  { label: "Instagram", Icon: FaInstagram },
  { label: "LinkedIn", Icon: FaLinkedinIn },
  { label: "YouTube", Icon: FaYoutube },
  { label: "X", Icon: FaXTwitter },
];

const SocialLinksSection = () => (
  <section
    aria-label="Social media"
    className="flex items-center justify-center gap-5 text-2xl"
  >
    {socialNetworks.map(({ label, Icon }) => (
      <span key={label} role="img" aria-label={label}>
        <Icon aria-hidden="true" />
      </span>
    ))}
  </section>
);

export default SocialLinksSection;
