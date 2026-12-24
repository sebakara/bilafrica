export const practiceIdentity = {
  Build: {
    accent: "text-brand",
    rule: "bg-brand",
    surface: "bg-soft",
    icon: "text-brand",
    invert: false,
  },
  Research: {
    accent: "text-lagoon",
    rule: "bg-lagoon",
    surface: "bg-tealsoft",
    icon: "text-lagoon",
    invert: false,
  },
  Advise: {
    accent: "text-white",
    rule: "bg-aqua",
    surface: "bg-navy",
    icon: "text-aqua",
    invert: true,
  },
  Innovate: {
    accent: "text-teal",
    rule: "bg-teal",
    surface: "bg-gradient-to-br from-soft to-tealsoft",
    icon: "text-teal",
    invert: false,
  },
} as const;

export type PracticeName = keyof typeof practiceIdentity;
