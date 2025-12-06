import React from "react";
import AuthBgImage from "../../assets/AuthBg.png";
import BellaLogo from "../../assets/logo.png";
import { cn } from "../../lib/utils";
import AuthCarousel from "./AuthCarousel";

const AuthBg = ({ className, children }) => {
  return (
    <div className="fixed top-0 left-0 flex w-full h-full">
      <img
        src={AuthBgImage}
        alt="AuthBgImage"
        className={cn("h-full object-cover w-1/2 max-lg:hidden", className)}
      />
      <img
        src={BellaLogo}
        alt="BellaLogo"
        className="fixed z-50 w-32 top-5 left-5"
      />
      <AuthCarousel />
      <div className="flex-1 bg-[#3a3a3a] relative overflow-hidden">
        <span className="absolute top-0 right-10 translate-x-1/2 -translate-y-1/2 pointer-events-none shadow-2xl blur-3xl shadow-[#5CD5AF] size-96 filter opacity-35 rounded-full bg-[#C686FE] animation-delay-4000"></span>
        <span className="absolute z-10 bottom-0 left-0 -translate-x-1/2 translate-y-1/2 pointer-events-none blur-3xl shadow-2xl shadow-[#C686FE] size-96 delay-1000 filter opacity-35 rounded-full bg-[#5CD5AF] "></span>
        {children}
      </div>
    </div>
  );
};

export default AuthBg;
