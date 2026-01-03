import {
  HERO_TITLE,
  HERO_BUTTON_TEXT,
  HERO_SUBTITLE,
  heroCardData,
} from "../localDB/datas";

import MobileHowWeWorkIcon from "../assets/bg-pattern-how-we-work-mobile.svg";
import DesktopHowWeWorkIcon from "../assets/bg-pattern-how-we-work-desktop.svg";

const Hero = () => {
  return (
    <>
      <div className="pt-25 px-5 md:pt-50 md:px-30">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col items-center md:items-baseline px-5 text-center gap-5 mb-10">
            <div className="relative">
              <div className="w-40 h-px bg-(--gray-700)"></div>
            </div>

            <span className="text-5xl heading-font font-semibold tracking-wider mb-10 md:mt-5 md:font-normal">
              {HERO_TITLE}
            </span>

            <div className="flex flex-col md:flex-row md:mt-10 md:justify-between md:gap-10">
              {heroCardData.map((card, i) => (
                <div className="flex flex-col items-center gap-5 mb-10" key={i}>
                  <img src={card.icon} alt="card icon" />
                  <span className="text-2xl heading-font font-semibold tracking-widest mt-5">
                    {card.title}
                  </span>
                  <p className="opacity-50">{card.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex flex-col md:flex-row md:justify-between items-center text-white gap-5 bg-(--blue-950) px-10 py-20 md:py-10">
            <img
              src={MobileHowWeWorkIcon}
              alt=""
              className="absolute top-0 right-0 md:hidden w-55 h-[90%]"
            />
            <img
              src={DesktopHowWeWorkIcon}
              alt=""
              className="absolute top-0 right-0 hidden md:block  h-full"
            />
            <span className="text-5xl heading-font tracking-wider text-center md:text-left mb-5 z-50 md:w-[50%]">
              {HERO_SUBTITLE}
            </span>
            <button
              className="px-10 md:mr-10 border py-2 relative transition-all duration-300 hover:text-black after:content-['']
            after:absolute
            after:inset-0
            after:bg-white
            after:scale-x-0
            after:origin-left
            after:transition-transform
            after:duration-300
            hover:after:scale-x-100
            after:z-0"
            >
              <span className="relative z-10">{HERO_BUTTON_TEXT}</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
