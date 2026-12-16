"use client";

import { useTemplate } from "@/providers/TemplateProvider";

import Hero from "@/components/sections/Hero";
import CategoryList from "@/components/sections/CategoryList";
import ProductCatalog from "@/components/sections/ProductCatalog";

export default function TemplateRenderer() {

  const template = useTemplate();

  return (
    <>
      {template.sections.map((section) => {

        switch (section.type) {

          case "hero":
            return (
              <Hero
                key={section.id}
                title={section.title}
                description={section.description}
                image={section.image}
              />
            );

          case "categories":
            return (
              <CategoryList
                key={section.id}
                title={section.title}
              />
            );

          case "products":
            return (
              <ProductCatalog
                key={section.id}
                title={section.title}
              />
            );

          default:
            return null;
        }
      })}
    </>
  );
}