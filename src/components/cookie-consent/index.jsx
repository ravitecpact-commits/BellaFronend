import React from "react";

const CookieConsent = ({ onClick }) => {
  return (
    <div className="fixed bottom-5 right-5 z-[500] mx-auto">
      <span style={{ backgroundColor: "rgb(255, 255, 255)" }}>
        <div className="p-6 bg-white rounded-lg shadow-lg cursor-auto w-72">
          <div className="relative w-16 mx-auto mb-3 -mt-10">
            <img
              className="-mt-1"
              src="https://www.svgrepo.com/show/30963/cookie.svg"
              alt="Cookie Icon SVG"
            />
          </div>
          <span className="block w-full mb-3 leading-normal text-gray-800 sm:w-48 text-md">
            We use cookies to provide a better user experience.
          </span>
          <div className="flex items-center justify-between">
            <a
              className="mr-1 text-xs text-gray-400 hover:text-gray-800"
              href="#"
            >
              Privacy Policy
            </a>
            <div className="w-1/2">
              <button
                type="button"
                onClick={onClick}
                className="w-full px-4 py-2 text-base font-semibold text-center transition duration-200 ease-in rounded-lg shadow-md text-text bg-primary hover:bg-primary-dark focus:ring-primary-light focus:ring-offset-primary/20 focus:outline-none focus:ring-2 focus:ring-offset-2 "
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      </span>
    </div>
  );
};

export default CookieConsent;
