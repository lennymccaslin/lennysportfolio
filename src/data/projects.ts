import type { Project } from "../types";
import flashcardImage from "../assets/flashcard-app.png";
import meshAiImage from "../assets/mesh-ai.png";
import workspaceHubImage from "../assets/workspace-hub.png";

export const projects: Project[] = [
  {
    id: "mesh-ai",
    name: "MeshAI",
    description: [
      "An AI assistant that lets users upload documents and ask questions about them using retrieval-augmented generation.",
      "Built with React, TypeScript, Express, MongoDB, Docker, Caddy, and AWS EC2.",
    ],
    image: meshAiImage,
    githubUrl: "https://github.com/lennymccaslin/ai-se_project_mesh-ai",
    liveUrl: "https://lennysmeshai.happyminecraft.org",
  },

  {
    id: "flashcard-app",
    name: "Flashcard App",
    description: [
      "A study app for creating and managing flashcard decks and practicing cards in a carousel.",
      "Built with HTML, CSS, and JavaScript.",
    ],
    image: flashcardImage,
    githubUrl: "https://github.com/lennymccaslin/ai-se_project_flashcards",
    liveUrl: "https://lennymccaslin.github.io/ai-se_project_flashcards/",
  },

  {
    id: "workspace-hub",
    name: "Workspace Hub",
    description: [
      "A team workspace for managing projects, tasks, bookings, and organization access.",
      "Built with React, TypeScript, Vite, Tailwind CSS, Node.js, Express, and MongoDB.",
    ],
    image: workspaceHubImage,
    githubUrl: "https://github.com/lennymccaslin/ai-se_project_workspacehub",
    liveUrl: "https://ai-se-project-workspacehub-u7ff.vercel.app",
  },
];

export type { Project };
