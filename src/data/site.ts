type Site = {
  /** Leave a destination undefined until it is verified: undefined ones are never rendered. */
  contact: { email?: string; linkedin?: string };
  navigation: { label: string; href: string }[];
  seo: { title: string; description: string };
};

export const site: Site = {
  contact: {},
  navigation: [
    { label: "Services", href: "#services" },
    { label: "Experience", href: "#experience" },
    { label: "How we work", href: "#how-we-work" },
  ],
  seo: {
    title: "Paxshift | Digital design & development for airlines",
    description:
      "Paxshift designs and builds websites and web applications for airlines, supporting online sales, passenger self-service and everyday operations.",
  },
};
