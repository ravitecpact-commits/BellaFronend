import React from "react";
import Header from "../../header";
import { cn } from "../../../lib/utils";
import Background from "../background";

const Theme = ({ gradient, theme, colors, onClick, isActive }) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-xl hover:shadow-lg hover:shadow-primary outline-none transition-all duration-500 focus:border-white h-36 w-56 relative overflow-hidden",
        { "border-secondary border-2": !isActive, "border-primary border-2": isActive }
      )}
    >
      <div>
        {/* <Header className="absolute top-0 left-0 w-full h-full scale-[0.2]" /> */}
      </div>
      <Background
        className="w-full h-full"
        gradient={gradient}
        theme={theme}
      />
    </button>
  );
};

export default Theme;
