import type { WebsiteTemplate } from "@/types/template";

export const templates: WebsiteTemplate[] = [
  {
    id: 1,
    name: "Modern",
    storeName: "SHOP.",
    theme: {
      primaryColor: "#171717",
      backgroundColor: "#ffffff",
      textColor: "#171717",
      heroColor: "#f1eee7"
    },
    sections: [
      {
        id: "hero",
        type: "hero",
        title: "Make everyday better.",
        description: "Discover your favorite essentials.",
        image: "/images/hero.jpg"
      },
      {
        id: "categories",
        type: "categories",
        title: "Shop by Category"
      },
      {
        id: "products",
        type: "products",
        title: "Featured Products"
      }
    ]
  },
  {
    id: 2,
    name: "Urban",
    storeName: "URBAN.",
    theme: {
      primaryColor: "#1d4ed8",
      backgroundColor: "#f4f7ff",
      textColor: "#172554",
      heroColor: "#dbeafe"
    },
    sections: [
      {
        id: "hero",
        type: "hero",
        title: "Upgrade your lifestyle.",
        description: "Explore our latest collection.",
        image: "/images/hero.jpg"
      },
      {
        id: "products",
        type: "products",
        title: "Popular Products"
      },
      {
        id: "categories",
        type: "categories",
        title: "Explore Categories"
      }
    ]
  },
  {
    id: 3,
    name: "Nature",
    storeName: "NATURE.",
    theme: {
      primaryColor: "#166534",
      backgroundColor: "#f7faf5",
      textColor: "#14532d",
      heroColor: "#e2efdc"
    },
    sections: [
      {
        id: "categories",
        type: "categories",
        title: "Explore Categories"
      },
      {
        id: "hero",
        type: "hero",
        title: "Enjoy the simple things.",
        description: "Products for everyday living.",
        image: "/images/hero.jpg"
      },
      {
        id: "products",
        type: "products",
        title: "Our Collection"
      }
    ]
  }
];