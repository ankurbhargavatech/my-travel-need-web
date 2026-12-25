import React from "react";
import { Link } from "react-router-dom";

const CopyrightSection = () => (
  <section className="flex flex-col items-center justify-center gap-2">
    <Link to="/" className="text-xl font-bold transition hover:text-primary">
      MyMotorMart
    </Link>
    <p className="text-sm">
      &copy; {new Date().getFullYear()} MyMotorMart. All rights reserved.
    </p>
  </section>
);

export default CopyrightSection;
