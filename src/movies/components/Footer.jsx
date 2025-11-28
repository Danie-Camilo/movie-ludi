import React, { forwardRef } from "react";
import Logo from "@/assets/logo.png";

export const Footer = forwardRef((props, ref) => {
  return (
    <section
      ref={ref}
      className="bg-[#032541]"
      id="footer-section"
    >
      <section className="bg-[#021B2F] flex flex-col items-center justify-center py-12 gap-4 ">
        <div className="flex flex-col text-center justify-center items-center">
          <img className="block mx-auto w-25" src={Logo} alt="Logo" />
          <p>All rights Reserved. © 2025 Muvi.</p>
        </div>
      </section>
    </section>
  );
});