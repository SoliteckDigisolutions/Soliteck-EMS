
export interface Application {
  id: string;
  name: string;
  description: string;
  url: string;
  category: string;
  icon: string;
  status: "active" | "inactive";
}

export const applications: Application[] = [
  {
    id: "soul",
    name: "SOUL Fintech",
    description: "Financial services and transactions",
    url: "https://soul.soliteck.com",
    category: "Fintech",
    icon: "wallet",
    status: "active",
  },
  {
    id: "sui",
    name: "Soliteck UI",
    description: "Component library and design system",
    url: "https://ui.soliteck.com",
    category: "Development",
    icon: "component",
    status: "active",
  },
  {
    id: "ems",
    name: "Employee Management",
    description: "Employee reports and performance",
    url: "https://ems.soliteck.com",
    category: "Management",
    icon: "users",
    status: "active",
  },
  {
    id: "ai",
    name: "SOUL AI",
    description: "AI tools and integrations",
    url: "https://ai.soliteck.com",
    category: "AI",
    icon: "brain-circuit",
    status: "active",
  },
];
