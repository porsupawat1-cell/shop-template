export interface Theme {
  primaryColor: string;
  backgroundColor: string;
  textColor: string;
  heroColor: string;
}

export type TemplateSection =
  | {
      id: string;
      type: "hero";
      title: string;
      description: string;
      image: string;
    }
  | {
      id: string;
      type: "categories";
      title: string;
    }
  | {
      id: string;
      type: "products";
      title: string;
    };

export interface WebsiteTemplate {
  id: number;
  name: string;
  storeName: string;
  theme: Theme;
  sections: TemplateSection[];
}