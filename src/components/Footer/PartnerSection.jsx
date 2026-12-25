import React from "react";
import { Link } from "react-router-dom";

const PartnerSection = () => (
  <section className="flex flex-col items-center justify-center">
    <Link
      to="/partner"
      className="text-xl font-bold transition hover:text-primary"
    >
      Partner with us
    </Link>
  </section>
);

export default PartnerSection;
