export const courses: {
  code: string;
  title: string;
  description: string;
  semester?: string;
  status?: "In development";
}[] = [
  {
    code: "CSC 364",
    title: "Data Structures and Algorithms",
    semester: "Fall 2025 · Spring 2026 · Fall 2026",
    description:
      "Organizing data, reasoning about complexity, and choosing algorithms with care.",
  },
  {
    code: "ASE 230",
    title: "Server-Side Programming",
    semester: "Fall 2025 · Fall 2026",
    description:
      "Building the logic, data handling, and foundations behind web applications.",
  },
  {
    code: "INF 286",
    title: "Introduction to Web Development",
    semester: "Fall 2026",
    description:
      "Creating accessible, responsive experiences with the building blocks of the web.",
  },
  {
    code: "ASE 220",
    title: "Full-Stack Application Development",
    semester: "Spring 2026",
    description:
      "Designing and implementing full-stack applications using modern technologies and frameworks.",
  },
  {
    code: "CSC 392",
    title: "Topics: Natural Language Processing",
    status: "In development",
    description:
      "Understanding the evolution of natural language processing methods.",
  },
];
// Add semester only when confirmed, e.g. semester: 'Fall 2026'. Descriptions summarize instructional areas.
