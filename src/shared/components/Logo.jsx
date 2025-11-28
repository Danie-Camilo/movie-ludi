import logo from "@/assets/logo.png";
import { useState } from "react";

import React from "react";

const Logo = () => {
  return (
    <div className=" bg-transparent flex items-center font-semibold ">
      <img src={logo} alt="Logo" className="w-24" />
      <h2 className=" text-white">Blocks of joy </h2>
    </div>
  );
};

export default Logo;
