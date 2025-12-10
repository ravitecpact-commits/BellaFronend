import React, { useState, useRef, useEffect } from "react";
import { HoverBorderGradient } from "../ui/hover-border-gradient";
import { Button } from "../ui/moving-border";
import { SlidersHorizontal, User, SignIn, UserPlus } from "@phosphor-icons/react";
import { cn } from "../../lib/utils";
import Preferences from "../preferance";
import BellaLogo from "../../assets/logo.png";
import { useTour } from "../tour/TourProvider";
import { Link } from "react-router-dom";
import SignupModal from "../auth/SignupModal";

const Header = ({ className, isPlaying, isLoading, theme, setTheme, onOpenRegister }) => {
  const [isPreferanceOpen, setIsPreferenceOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const userMenuRef = useRef(null);

  const { aboutUsRef, settingsRef } = useTour();

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    if (isUserMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isUserMenuOpen]);
  return (
    <nav className={cn("w-full fixed top-4 z-20", className)}>
      <div className="mx-auto w-[90%] flex items-center px-5 h-20 bg-primary-light/60 rounded-3xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-[16.3px] border-2 border-primary">
        {/* <h1 className={cn("flex-1 font-mono text-4xl font-medium text-white", {
          "text-blac": theme === 'mountain'
        })}>
          Bella
        </h1> */}
        <img src={BellaLogo} alt="BellaLogo" className="w-32 sm:w-36" />
        <div className="flex gap-1 ml-auto md:gap-2 whitespace-nowrap items-center">
          <Link to="/about-us" ref={aboutUsRef}>
            <Button
              onClick={() => setIsPreferenceOpen(false)}
              borderRadius="1.75rem"
              className="p-0 font-sans text-[0.6rem] transition-all duration-300 ease-in-out md:text-base bg-primary hover:bg-primary-dark text-balance "
              containerClassName={
                "h-10 w-32 flex items-center justify-center md:w-48"
              }
            >
              <span className="text-text">A Note from our Heart</span>
            </Button>
          </Link>
          <span ref={settingsRef} onClick={() => setIsPreferenceOpen(!isPreferanceOpen)}>
            <Button
              // onClick={() => setIsPreferenceOpen(true)}
              borderRadius="1.75rem"
              className="p-0 font-sans text-lg transition-all duration-300 ease-in-out bg-primary hover:bg-primary-dark text-text"
              containerClassName={
                "h-10 w-10 flex items-center justify-center md:w-40"
              }
            >
              <SlidersHorizontal
                className="text-base md:text-xl md:me-2"
                weight="duotone"
              />
              <span className="max-md:hidden">Settings</span>
            </Button>
          </span>
          
          {/* User Icon with Dropdown */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="h-10 w-10 flex items-center justify-center rounded-[1.75rem] bg-primary hover:bg-primary-dark text-text transition-all duration-300 ease-in-out"
              aria-label="User menu"
            >
              <User size={20} weight="duotone" />
            </button>
            
            {/* Dropdown Menu */}
            {isUserMenuOpen && (
              <div className="absolute right-0 top-12 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-xl shadow-lg border-2 border-primary/20 overflow-hidden z-50">
                <Link
                  to="/login"
                  onClick={() => setIsUserMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-text hover:bg-primary/20 transition-colors cursor-pointer"
                >
                  <SignIn size={20} weight="duotone" />
                  <span className="font-medium">Login</span>
                </Link>
                <button
                  onClick={() => {
                    setIsUserMenuOpen(false);
                    // If onOpenRegister is provided, use it to open the welcome popup
                    // Otherwise, open the signup modal
                    if (onOpenRegister) {
                      onOpenRegister();
                    } else {
                      setIsSignupModalOpen(true);
                    }
                  }}
                  className="flex items-center gap-3 px-4 py-3 text-text hover:bg-primary/20 transition-colors cursor-pointer border-t border-primary/10 w-full text-left"
                >
                  <UserPlus size={20} weight="duotone" />
                  <span className="font-medium">Sign Up</span>
                </button>
              </div>
            )}
          </div>

          {isPreferanceOpen && (
            <Preferences
              onClose={() => setIsPreferenceOpen(false)}
              isPlaying={isPlaying}
              isLoading={isLoading}
              theme={theme}
              setTheme={setTheme}
            />
          )}
        </div>
      </div>
      
      {/* Signup Modal */}
      <SignupModal isOpen={isSignupModalOpen} onClose={() => setIsSignupModalOpen(false)} />
    </nav>
  );
};

export default Header;
