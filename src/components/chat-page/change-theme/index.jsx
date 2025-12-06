import React, { useState } from "react";

import BrushImg from "../../../assets/d6944a181970aea614d22bb60a746849.png";
import ThemeModal from "./ThemeModal";

const ChangeTheme = ({ theme, setTheme }) => {
  const [isThemModalOpen, setIsThemModalOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setIsThemModalOpen(true)}
        className="fixed z-10 p-2 transition-all duration-300 border-2 shadow-md shadow-secondary bottom-16 bg-secondary md:bottom-4 left-4 rounded-2xl hover:bg-primary-light group border-primary-dark"
      >
        <img
          src={BrushImg}
          alt="change theme"
          aria-label="change theme"
          className="transition-all duration-300 size-6 group-hover:scale-110 group-active:scale-95"
        />
      </button>
      {isThemModalOpen && (
        <ThemeModal
          open={isThemModalOpen}
          onClose={() => setIsThemModalOpen(false)}
          setTheme={setTheme}
          theme={theme}
        />
      )}
    </>
  );
};

export default ChangeTheme;
