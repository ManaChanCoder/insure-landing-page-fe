import "./comp.css";

import {
  BANNER_TITLE,
  BANNER_SUBTITLE,
  BANNER_BUTTON_TEXT,
  BANNER_IMAGE_ALT,
} from "../localDB/datas"; //local DB

const Banner = () => {
  return (
    <div className="bg-(--blue-950) w-full h-full md:px-20 md:py-10 text-white">
      <div className="flex flex-col-reverse md:flex-row justify-center items-center h-full relative ">
        <div className="py-30 text-center md:text-left md:py-5 px-10 w-full md:w-1/2 relative md:block">
          <div className="h-1 w-24 bg-white mb-10 hidden md:block"></div>
          <h1 className="text-[55px] relative leading-15 md:text-5xl md:font-bold heading-font mb-5 z-50">
            {BANNER_TITLE}
          </h1>
          <p className="mb-10">{BANNER_SUBTITLE}</p>
          <button
            className="px-10 py-2 border border-white relative overflow-hidden
            after:content-['']
            after:absolute
            after:inset-0
            after:bg-white
            after:scale-x-0
            after:origin-left
            after:transition-transform
            after:duration-300
            hover:after:scale-x-100
            after:z-0
            after:w-full

            hover:text-black"
          >
            <span className="relative z-10">{BANNER_BUTTON_TEXT}</span>
          </button>

          <div className="banner-left-bg absolute top-0 left-0 w-55 h-55 md:hidden"></div>
          <div className="banner-right-bg absolute -bottom-35 right-0 w-75 h-75 md:hidden"></div>
        </div>

        <div className="w-full md:w-1/2">
          <img
            src={BANNER_IMAGE_ALT}
            alt="banner image"
            className="w-full md:w-auto md:absolute md:top-0"
          />
        </div>

        <div className="banner-left-bg md:absolute md:top-62.5 md:-left-32.5 md:h-125 md:w-50"></div>
        <div className="banner-right-bg md:absolute md:-top-10 md:-right-20 md:h-90 md:w-75 md:z-50"></div>
      </div>
    </div>
  );
};

export default Banner;
