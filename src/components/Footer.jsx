import React from "react";
import PartnerSection from "./Footer/PartnerSection";
import FooterLinksSection from "./Footer/FooterLinksSection";
import SocialLinksSection from "./Footer/SocialLinksSection";
import CopyrightSection from "./Footer/CopyrightSection";

const Footer = () => {
  return (
    <footer className="mt-14 bg-secondary text-white">
      <div className="grid grid-cols-1 items-center justify-items-center gap-8 px-5 py-10 text-center sm:grid-cols-2 md:px-16 lg:grid-cols-4 lg:px-28">
        <div className="flex w-full self-stretch items-center justify-center border-b border-white/30 pb-8 last:border-b-0 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8 lg:last:border-r-0 lg:last:pr-0">
          <PartnerSection />
        </div>
        <div className="flex w-full self-stretch items-center justify-center border-b border-white/30 pb-8 last:border-b-0 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8 lg:last:border-r-0 lg:last:pr-0">
          <FooterLinksSection />
        </div>
        <div className="flex w-full self-stretch items-center justify-center border-b border-white/30 pb-8 last:border-b-0 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8 lg:last:border-r-0 lg:last:pr-0">
          <SocialLinksSection />
        </div>
        <div className="flex w-full self-stretch items-center justify-center border-b border-white/30 pb-8 last:border-b-0 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8 lg:last:border-r-0 lg:last:pr-0">
          <CopyrightSection />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
