export interface ServiceSection {
  id: string;
  title: string;
  description: string;
  fields: FormField[];
}

export interface FormField {
  id: string;
  label: string;
  type: "text" | "textarea" | "select" | "number";
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

export interface PremiumService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  sections: ServiceSection[];
  documentSections: string[];
  tag: string;
}

export interface GeneratedDocument {
  serviceId: string;
  title: string;
  clientName: string;
  date: string;
  sections: { title: string; content: string }[];
}
