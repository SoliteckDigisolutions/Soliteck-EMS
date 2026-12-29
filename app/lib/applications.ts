
export interface Application {
  id: string;
  name: string;
  description: string;
  url: string;
  category?: string;
  icon: string;
  status: "active" | "inactive";
}

export const applications: Application[] = [
  {
    id: "SOLITECK-EMS_IT",
    name: "SOLITECK-EMS_IT",
    description: "Employee Management System for IT Team",
    url: "https://soliteck-ems-liart.vercel.app/",
    category: "Management",
    icon: "wallet",
    status: "active",
  },
  {
    id: "SOLITECK-LMS_IT",
    name: "SOLITECK-LMS_IT",
    description: "Learning Management System for IT Team",
    url: "https://solitecklms.vercel.app/",
    category: "Development",
    icon: "component",
    status: "active",
  },
  {
    id: "SOLITECK-EMS_OPT",
    name: "SOLITECK-EMS_OPT",
    description: "Employee Management System for Operations Team",
    url: "https://ems.soliteck.com",
    category: "Management",
    icon: "users",
    status: "active",
  },
];
