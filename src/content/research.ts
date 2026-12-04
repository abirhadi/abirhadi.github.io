import type { ResearchId } from "./types";

export const research: {
  id: ResearchId;
  number: string;
  title: string;
  description: string;
  keywords: string[];
  question: string;
}[] = [
  {
    id: "autonomous",
    number: "01",
    title: "Autonomous & verifiable intelligent systems",
    description:
      "How can autonomous intelligent systems interpret requirements, coordinate specialized capabilities, and produce behavior that can be systematically evaluated? My research investigates agentic AI and collaborative multi-agent software engineering, including the relationship between requirement interpretation, functional correctness, design diversity, and verification.",
    keywords: ["Agentic AI", "Software verification", "Multi-agent systems"],
    question: "How do we make autonomy accountable?",
  },
  {
    id: "efficient",
    number: "02",
    title: "Efficient & adaptive machine intelligence",
    description:
      "Building on task-dependent neural network pruning, I investigate continual learning in compressed language and vision-language models and the possibility of reusable computational optimization strategies. The broader question is how such capabilities can be learned, transferred, and coordinated over time while preserving reliability.",
    keywords: [
      "Model compression",
      "Continual learning",
      "Computational optimization",
    ],
    question: "How can intelligence adapt its own computation?",
  },
  {
    id: "perception",
    number: "03",
    title: "Machine perception & intelligent sensing",
    description:
      "Connecting learning algorithms to physical environments through computer vision and multimodal representations. Current and prior collaborations address infrastructure inspection, thermal and RGB imagery, multimodal anomaly detection, and data-driven agricultural decision support.",
    keywords: ["Computer vision", "Multimodal learning", "Intelligent sensing"],
    question: "What can machines learn to see and understand?",
  },
];
