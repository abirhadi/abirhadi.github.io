import type { Project } from "./types";

// Research questions and status labels distinguish investigations from achieved results.
export const projects: Project[] = [
  {
    id: "multi-agent",
    title:
      "Understanding Requirements, Creativity, and Verification in End-to-End Collaborative Multi-Agent Software Engineering",
    shortTitle: "From requirements to working software",
    area: "autonomous",
    status: "Ongoing research",
    summary:
      "Investigating how collaborative AI agents interpret requirements and generate functional web applications.",
    motivation:
      "This project examines the relationship between requirement fulfillment, functional correctness, and design diversity in AI-generated software through controlled experiments and behavioral evaluation.",
    methods: [
      "Multi-agent systems",
      "Requirements engineering",
      "Functional testing",
      "Design diversity",
    ],
    publicationIds: [],
  },
  {
    id: "compression",
    title: "Lifelong Task-Aware, Model-Agnostic Computational Self-Optimization",
    shortTitle: "Learning to optimize computation",
    area: "efficient",
    status: "Ongoing research",
    summary:
      "Investigating whether computational optimization strategies can be learned and transferred across models, tasks, and resource constraints.",
    motivation:
      "The long-term objective is to develop reusable optimization capabilities that select and coordinate computational transformations as objectives evolve, while evaluating trade-offs among efficiency, performance, and reliability.",
    methods: [
      "Task-aware compression",
      "Multi-objective optimization",
      "Transfer learning",
      "Adaptive computation",
    ],
    publicationIds: [
      "dissertation-2025",
      "intrinsic-2024",
      "pruning-2023",
      "complexity-2022",
    ],
  },
  {
    id: "verification",
    title: "Verification of compressed AI models",
    shortTitle: "Reliability under computational change",
    area: "efficient",
    status: "Research theme",
    summary:
      "Exploring how compression-induced changes in model behavior can be characterized, tested, and potentially verified.",
    motivation:
      "When a model's computational structure is modified, aggregate accuracy alone may not capture changes in reliability. This direction investigates behavioral evaluation and verification of compressed models.",
    methods: ["Model compression", "Behavioral evaluation", "Verification"],
    publicationIds: ["dissertation-2025", "intrinsic-2024"],
  },
  {
    id: "continual-learning",
    title: "Learning Without Forgetting: A Deep Dive on Continual Learning in LLMs and VLMs",
    shortTitle: "Learning without forgetting",
    area: "efficient",
    status: "Completed research",
    summary:
      "A Summer 2026 fellowship project examining continual learning in large language and vision-language models.",
    motivation:
      "The project synthesized existing work on continual learning and catastrophic forgetting, identified open problems, and established directions for subsequent empirical investigation.",
    methods: ["Continual learning", "Catastrophic forgetting", "Literature synthesis"],
    publicationIds: [],
  },
  {
    id: "thermal",
    title: "Thermal image-based infrastructure inspection",
    shortTitle: "Reading the physical world",
    area: "perception",
    status: "Ongoing research",
    summary:
      "Collaborative research on automated bridge deck inspection with RGB and thermal imagery.",
    motivation:
      "Inspection requires interpreting observations in their physical context. This research integrates computer vision and thermal sensing to analyze infrastructure condition and detect delamination.",
    methods: [
      "Thermal imaging",
      "Computer vision",
      "Infrastructure inspection",
    ],
    publicationIds: ["bridge-delamination-2026", "bridge-inspection-2026"],
  },
  {
    id: "multimodal",
    title: "Multimodal AI for anomaly detection",
    shortTitle: "Different signals. A richer picture.",
    area: "perception",
    status: "Research theme",
    summary:
      "Combining heterogeneous representations to understand anomalies in imagery.",
    motivation:
      "Different representations capture different aspects of a scene. Published work on satellite imagery provides a basis for asking how complementary information can inform anomaly classification.",
    methods: [
      "Representation learning",
      "Multimodal fusion",
      "Anomaly classification",
    ],
    publicationIds: ["multimodal-2024"],
  },
  {
    id: "agricultural-decision-support",
    title: "Data-driven agricultural decision support",
    shortTitle: "Intelligence for agricultural decisions",
    area: "perception",
    status: "Research theme",
    summary:
      "Collaborative research connecting sensor observations and predictive models with practical agricultural decisions.",
    motivation:
      "Published collaborations investigate non-destructive soil characterization and decision-oriented forecasting for irrigation management.",
    methods: ["Predictive modeling", "Time-series forecasting", "Intelligent sensing"],
    publicationIds: ["irrigation-2026", "soil-compaction-2026"],
  },
];
