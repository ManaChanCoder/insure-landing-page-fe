// navigation interface
export interface NavigationBarState {
  logo: string;
  button: [string, string, string, string];
}

// hero interface
export interface HeroState {
  icon: string;
  title: string;
  description: string;
}

// footer interface
export interface FooterState {
  title: string;
  subTitle: string[];
}
