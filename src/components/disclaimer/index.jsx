import React, { useState } from "react";
import { BackgroundGradient } from "../ui/backgrond-gradient";
import { Checkbox } from "antd";
import { cn } from "../../lib/utils";

const Disclaimer = ({ onAccept }) => {
  const [isRead, setIsRead] = useState(false);

  return (
    <div className="fixed inset-0 flex items-center justify-center w-screen h-screen overflow-auto z-[100]">
      <div className="fixed inset-0 z-10 w-screen h-screen bg-black bg-opacity-30" />
      <BackgroundGradient
        containerClassName={"relative z-20 max-sm:mx-6"}
        className="z-20 overflow-hidden max-w-[40rem] text-white my-0 rounded-[22px] bg-[#3a3a3a]"
      >
        <h1 className="p-4 text-3xl text-center text-white md:p-6">
          Welcome to Be-lla!
        </h1>
        <div className="p-4 pt-0 mb-4 overflow-auto text-xs text-justify md:p-6 md:text-sm">
          <p>
            Our audience and services are directed to individuals 13 years and
            older. Our services are not intended for children under the age of
            13. By signing up, you confirm that you are 13 years of age or
            older. If we discover that you are under 13 (or the applicable
            minimum age in your region, if greater), we will discontinue
            providing services to you and delete your account and data.
          </p>

          <p className="mt-4">
            Furthermore, we may limit the collection, use, and storage of
            information for users under 18. In some cases, certain features may
            not be available to individuals under 18 years of age.
          </p>

          <p className="mt-4">
            By entering, you confirm that
            you are over 18 years old at the time of signup and comply with all
            local laws.
          </p>
        </div>

        <Checkbox
          checked={isRead}
          onChange={(e) => setIsRead(e.target.checked)}
          className="p-3 px-6"
        >
          <span className="text-white">
            I have read and accept the terms and conditions.
          </span>
        </Checkbox>

        <div className="text-center">
          <button
            disabled={!isRead}
            onClick={() => {
                onAccept(); // Call the `onAccept` function
                // window.location.reload(); // Reload the page
              }}
            className={cn(
              "w-[93%] disabled:bg-slate-400 p-3 mb-10 mt-5 my-4 disabled:cursor-not-allowed border rounded-md ",
              {
                "bg-gradient-to-r from-[#5BD7A9] via-[#65C7DD] via-[#86A7FA] to-[#CC84FF]":
                  isRead,
              }
            )}
          >
            I am 18 and above, Enter
          </button>
        </div>
      </BackgroundGradient>
    </div>
  );
};

export default Disclaimer;
