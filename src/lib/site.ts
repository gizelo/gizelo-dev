export const site = {
  url: "https://www.gizelo.dev",
  name: "Robert Gizelo",
  jobTitle: "Full-Stack Engineer",
  title: "Robert Gizelo · Full-Stack Engineer",
  description:
    "Full-stack engineer building web, mobile and desktop products end to end with React, Next.js, TypeScript, Node.js/NestJS and AI integrations. Open to full-time roles, contracts and projects.",
  cv: "/Robert-Gizelo-CV.pdf",
  ogImage: "/og-image.png",
  portrait: "/robert-gizelo-portrait-final.jpg",
  social: {
    linkedin: "https://www.linkedin.com/in/gizelo/",
    github: "https://github.com/gizelo",
    telegram: "https://t.me/gizelo",
  },
  email: "robertgizelo25@gmail.com",
  address: {
    street: "Kolpingstraße 5",
    city: "69493 Hirschberg an der Bergstraße",
    country: "Germany",
  },
} as const;

// Web3Forms access keys are public by design: they only allow sending to the verified inbox.
export const contactForm = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "d873518f-18c5-42c4-ad70-6ce7221ab790",
} as const;

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

export const caseStudyPath = (slug: string) => `/work/${slug}`;

export const caseStudyOgImage = (slug: string) => `${caseStudyPath(slug)}/og.png`;

export const appsPath = "/apps";

export const appPath = (slug: string) => `${appsPath}/${slug}`;
