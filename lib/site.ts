export const site = {
  name: "Agastya Sharma",
  url: "https://www.agastyasharma.dev",
  description:
    "I'm a machine learning engineer & software developer from Toronto, interested in inference, optimization, and RL. Seeking 2027 internships.",
  timeZone: "America/Toronto",
};

export const links = {
  email: "mailto:a764shar@uwaterloo.ca",
  github: "https://github.com/ayastaga",
  linkedin: "https://www.linkedin.com/in/agastya-sharma-uw/",
  x: "https://x.com/ayavasu",
  soundcloud: "https://soundcloud.com/aeiwon",
  vsco: "https://vsco.co/ayastaga/gallery",
  cv: "/Agastya_Sharma_MLE_Resume.pdf",
};

export interface NavItem {
  label: string;
  href: string;
  /** Opens in a new tab */
  external?: boolean;
}

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Play", href: "/play" },
  // The footer is on every page, so this scrolls in place
  { label: "Contact", href: "#contact" },
  { label: "CV", href: links.cv, external: true },
];
