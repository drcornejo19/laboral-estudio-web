import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type IconContentItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type ConsultationFormData = {
  name: string;
  phone: string;
  type: string;
  message: string;
};
