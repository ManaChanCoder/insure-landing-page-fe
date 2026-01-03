import {
  footerData,
  FOOTER_WEB_LOGO,
  FOOTER_SOCIAL_MEDIA,
} from "../localDB/datas";

import FooterImgMobileBg from "../assets/bg-pattern-footer-mobile.svg";
import FooterImgDesktopBg from "../assets/bg-pattern-footer-desktop.svg";

const Footer = () => {
  return (
    <>
      <div className="py-10 px-5 md:px-30 relative">
        <div className="flex flex-col md:flex-row md:justify-between items-center gap-10 border-b border-gray-400 pb-10 pt-28 relative z-10">
          <img src={FOOTER_WEB_LOGO} alt="footer logo" className="w-30 h-5" />
          <div className="flex gap-5 z-10">
            {FOOTER_SOCIAL_MEDIA.map((icon, i) => (
              <img
                src={icon}
                key={i}
                alt="social media icon"
                className="hover:scale-110 duration-200"
              />
            ))}
          </div>
          <img
            src={FooterImgMobileBg}
            alt=""
            className="md:hidden absolute top-0 -left-5 w-full "
          />
        </div>

        <div className="flex flex-col md:flex-row md:justify-between text-center md:text-left gap-10 py-10 select-none">
          {footerData.map((item, i) => (
            <div className="flex flex-col gap-5" key={i}>
              <span className="block opacity-50 uppercase font-semibold">
                {item.title}
              </span>
              {item.subTitle.map((sub, i) => (
                <span className="block uppercase font-semibold" key={i}>
                  {sub}
                </span>
              ))}
            </div>
          ))}
        </div>

        <img
          src={FooterImgDesktopBg}
          alt=""
          className="hidden md:block absolute top-20 left-0 "
        />
      </div>
    </>
  );
};

export default Footer;
