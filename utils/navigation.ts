// Types
import type { Link, FooterLinks } from "../../nuxtify-base/types/links";

// Main
export const navPrimaryCtaLink: Link = {
  text: "Get Started",
  to: "/docs/getting-started",
};

export const navSecondaryCtaLink: Link = {
  text: "",
  to: "",
};

export const navLinks: Link[] = [
  {
    text: "About",
    to: "/about",
  },
  {
    text: "Docs",
    to: "/docs",
  },
  // {
  //   text: "Wall of Love",
  //   to: "/testimonials",
  // },
  // {
  //   text: "Features",
  //   to: "/features",
  // },
];

// Footer
export const footerPrimaryLinks: FooterLinks[] = [
  {
    title: "Nuxtify",
    links: [
      // {
      //   text: "Pricing",
      //   to: "/pricing",
      // },
      // {
      //   text: "Wall of Love",
      //   to: "/testimonials",
      // },
      {
        text: "Docs",
        to: "/docs",
      },
      {
        text: "Changelog",
        to: "/changelog",
      },
    ],
  },
  {
    title: "Me",
    links: [
      {
        text: "About",
        to: "/about",
      },
      {
        text: "Contact",
        to: "/contact",
      },
    ],
  },
  {
    title: "Learn",
    links: [
      {
        text: "Marketing for Devs",
        href: "https://quietstartup.com",
      },
      {
        text: "Articles",
        to: "/articles",
      },
    ],
  },
];

export const footerSecondaryLinks: Link[] = [
  {
    text: "Privacy",
    to: "/privacy",
  },
  {
    text: "Terms",
    to: "/terms",
  },
  {
    text: "Accessibility",
    to: "/accessibility",
  },
];
