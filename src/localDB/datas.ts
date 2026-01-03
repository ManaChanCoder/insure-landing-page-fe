import type {
  NavigationBarState,
  HeroState,
  FooterState,
} from "./interfaceDatas"; // Adjusted import statement

// assets
import WebLogo from "../assets/logo.svg";
import BannerImage from "../assets/image-intro-desktop.jpg";
import SnappyIcon from "../assets/icon-snappy-process.svg";
import AffordableIcon from "../assets/icon-affordable-prices.svg";
import PeopleIcon from "../assets/icon-people-first.svg";
import FacebookIcon from "../assets/icon-facebook.svg";
import TwitterIcon from "../assets/icon-twitter.svg";
import InstagramIcon from "../assets/icon-instagram.svg";
import PinterestIcon from "../assets/icon-pinterest.svg";

// navigation bar Datas
export const navigationBarData: NavigationBarState = {
  logo: WebLogo,
  button: ["How we work", "Blog", "Account", "View Plans"],
};

// banner Datas
export const BANNER_TITLE: string = "Humanizing your insurance.";
export const BANNER_SUBTITLE: string =
  "Get your life insurance coverage easier and faster. We blend our expertise and technology to help you find the plan that’s right for you. Ensure you and your loved ones are protected.";
export const BANNER_BUTTON_TEXT: string = "View Plans";
export const BANNER_IMAGE_ALT: string = BannerImage;

// hero datas
export const HERO_TITLE: string = "We're different";
export const HERO_SUBTITLE: string = "Find out more about how we work";
export const HERO_BUTTON_TEXT: string = "How we work";
export const heroCardData: HeroState[] = [
  {
    icon: SnappyIcon,
    title: "Snappy Process",
    description:
      "Our application process can be completed in minutes, not hours. Don’t get stuck filling in tedious forms.",
  },
  {
    icon: AffordableIcon,
    title: "Affordable Prices",
    description:
      "We don’t want you worrying about high monthly costs. Our prices may be low, but we still offer the best coverage possible.",
  },
  {
    icon: PeopleIcon,
    title: "People First",
    description:
      "Our plans aren’t full of conditions and clauses to prevent payouts. We make sure you’re covered when you need it.",
  },
];

// footer datas
export const FOOTER_WEB_LOGO: string = WebLogo;
export const FOOTER_SOCIAL_MEDIA: string[] = [
  FacebookIcon,
  TwitterIcon,
  PinterestIcon,
  InstagramIcon,
];
export const footerData: FooterState[] = [
  {
    title: "Our Company",
    subTitle: ["How we work", "Why Insure?", "View Plans", "Reviews"],
  },
  {
    title: "Help Me",
    subTitle: ["FAQ", "Terms of Use", "Privacy Policy", "Cookies"],
  },
  { title: "Contact", subTitle: ["Sales", "Support", "Live Chat"] },
  { title: "Others", subTitle: ["Careers", "Press", "Licenses"] },
];
