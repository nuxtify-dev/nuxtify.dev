// Types
import type { Link, FooterLinks } from "../../nuxtify-base/types/links";

// Main
export const navPrimaryCtaLink: Link = {
  text: "Unlock Early Access",
  to: "/early-access",
  icon: mdiLockOpenVariant,
};
// export const navPrimaryCtaLink: Link = {
//   text: "Star on GitHub",
//   href: "https://github.com/nuxtify-dev/nuxtify-base",
//   icon: mdiGithub,
//   openInNew: true,
// };

export const navSecondaryCtaLink: Link = {
  text: "",
  to: "",
};

export const navLinks: Link[] = [
  {
    text: "About",
    to: "/about",
  },
  // {
  //   text: "Showcase",
  //   to: "/showcase",
  // },
  {
    text: "Docs",
    to: "/docs",
  },
  {
    text: "Pro",
    to: "/pro",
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
        text: "Pro",
        to: "/pro",
      },
      // {
      //   text: "Showcase",
      //   to: "/showcase",
      // },
      // {
      //   text: "Changelog",
      //   to: "/changelog",
      // },
      // {
      //   text: "Star on GitHub",
      //   href: "https://github.com/nuxtify-dev/nuxtify-base",
      //   openInNew: true,
      // },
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
        openInNew: true,
      },
      // {
      //   text: "Articles",
      //   to: "/articles",
      // },
    ],
  },
];

export const footerSecondaryLinks: Link[] = [
  // {
  //   text: "Privacy",
  //   to: "/privacy",
  // },
  // {
  //   text: "Terms",
  //   to: "/terms",
  // },
  // {
  //   text: "Accessibility",
  //   to: "/accessibility",
  // },
];
