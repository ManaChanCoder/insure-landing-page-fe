import { useState, useEffect } from "react";

import { navigationBarData } from "../localDB/datas"; // datas where sotred

// assets
import HamburgerIcon from "../assets/icon-hamburger.svg";
import CloseIcon from "../assets/icon-close.svg";
import MobilePatternBg from "../assets/bg-pattern-mobile-nav.svg";

const NavigationBar = () => {
  const [menuIsOpen, setMenuIsOpen] = useState<boolean>(false);

  const handleToggleMenu = () => {
    setMenuIsOpen(!menuIsOpen);
  };

  const handleScroll = () => {
    if (menuIsOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuIsOpen(false);
      }
    };
    handleScroll();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = "auto";
    };
  }, [menuIsOpen]);

  return (
    <div className="w-full h-20 px-10 md:px-20 py-3 flex justify-between items-center relative overflow-hidden">
      <img src={navigationBarData.logo} alt="website logo" />

      <div className="hidden md:flex gap-8 font-medium">
        {navigationBarData.button.map((btnText, index) => (
          <button
            key={index}
            className={`cursor-pointer ${
              index === 3
                ? "opacity-100 border-2 px-5 py-1"
                : "opacity-50 hover:opacity-100"
            }`}
          >
            {btnText}
          </button>
        ))}
      </div>

      {menuIsOpen ? (
        <button
          className="block md:hidden absolute right-10"
          onClick={handleToggleMenu}
        >
          <img
            src={CloseIcon}
            alt="menu"
            className="hover:scale-105 duration-200 transition-all"
          />
        </button>
      ) : (
        <button
          className="block md:hidden absolute right-6"
          onClick={handleToggleMenu}
        >
          <img
            src={HamburgerIcon}
            alt="menu"
            className="hover:scale-105 duration-200 transition-all"
          />
        </button>
      )}

      <div
        className={`
    fixed top-20 right-0 h-screen w-full
    transform transition-transform duration-300
    bg-(--gray-950)
    ${menuIsOpen ? "translate-y-0" : "translate-y-full"}
    z-40
  `}
      >
        <div className="flex flex-col gap-8 items-center text-white p-10">
          {navigationBarData.button.map((item, i) => (
            <button
              className={`text-2xl  ${
                i === 3
                  ? "border px-10 py-2 opacity-100 relative after:content-[''] after:absolute after:transition-transform after:scale-x-0 hover:after:scale-x-100 after:z-0 after:origin-left after:inset-0 after:duration-300 after:bg-white hover:text-black"
                  : "opacity-50 hover:opacity-100"
              }`}
              key={i}
            >
              {i === 3 ? <span className="relative z-10">{item}</span> : item}
            </button>
          ))}
        </div>
        <img src={MobilePatternBg} alt="nav pattern" className="w-full h-37" />
      </div>
    </div>
  );
};

export default NavigationBar;
