export type ResearchGroup = {
  label: string;
  items: {
    title: string;
    meta?: string;
  }[];
};

export const researchGroups: ResearchGroup[] = [
  {
    label: "Current research",
    items: [
      {
        title: "Tensor Rank of Multi-form W Tensors",
        meta: "High school paper",
      },
    ],
  },
  {
    label: "In preparation",
    items: [
      {
        title: "Rational–Integer Power Sum Gap Problem's Elementary Construction",
      },
      {
        title: "LCM Jump Inequality between Consecutive Primes (Erdős #458)",
      },
    ],
  },
  {
    label: "Ongoing",
    items: [
      {
        title: "DRP · Characteristic classes",
        meta: "Awaiting",
      },
    ],
  },
];

export type EducationEntry = {
  school: string;
  degree: string;
  dates?: string;
  courses?: string[];
};

export const educationEntries: EducationEntry[] = [
  {
    school: "University of Toronto",
    degree: "Undergraduate studies in mathematics and computer science",
    dates: "2026–present",
  },
  {
    school: "Beijing National Day School",
    degree: "High school diploma / IBDP",
    courses: [
      "Math AA HL",
      "CS SL",
      "Physics HL",
      "English B HL",
      "Economics SL",
      "Chinese LL SL",
    ],
  },
];

export const academicDetails = [
  {
    label: "Mathematics",
    detail:
      "All University of Toronto mathematics-specialist coursework up to and including second year; ongoing topology and real analysis.",
  },
  {
    label: "Programming",
    detail: "Python, Java.",
  },
  {
    label: "Tools",
    detail: "GitHub, LaTeX.",
  },
  {
    label: "Languages",
    detail:
      "Mandarin (native), English (academically proficient), Cantonese (basic), Italian (basic).",
  },
];

export type InterestGroup = {
  numeral: string;
  title: string;
  items: {
    name: string;
    detail?: string;
  }[];
};

export const interestGroups: InterestGroup[] = [
  {
    numeral: "I",
    title: "Theoretical mathematics",
    items: [
      {
        name: "Low-dimensional topology & geometric group theory",
        detail:
          "Mapping class groups, Floer homology, and geometric aspects of group actions on surfaces.",
      },
      {
        name: "Teichmüller theory",
        detail:
          "Quasiconformal / Ahlfors–Bers theory, hyperbolic geometry, and geodesic laminations.",
      },
      {
        name: "Differential & algebraic topology",
        detail: "Characteristic classes and classifying spaces.",
      },
      {
        name: "Complex geometry",
        detail: "Analytic complex geometry and Kähler geometry.",
      },
    ],
  },
  {
    numeral: "II",
    title: "Applied mathematics",
    items: [
      {
        name: "Convex optimization & reproducing kernel Hilbert spaces (RKHS)",
      },
    ],
  },
  {
    numeral: "III",
    title: "Computer science",
    items: [
      {
        name: "Agentic Systems & Developer Tooling",
        detail:
          "Custom CLI-based AI agent harnesses, minimalist human–agent workflows, and malleable software.",
      },
      {
        name: "LLM Agents & Verification",
        detail:
          "Autonomous goal-setting risks and Actor–Critic verification architectures.",
      },
      {
        name: "Open-Source Software Engineering",
        detail: "Practical systems building and developer infrastructure.",
      },
    ],
  },
];
