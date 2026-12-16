"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import type { CSSProperties, ReactNode } from "react";
import type { WebsiteTemplate } from "@/types/template";
import { getTemplates } from "@/services/template.service";

const TemplateContext =
  createContext<WebsiteTemplate | null>(null);

export default function TemplateProvider({
  children
}: {
  children: ReactNode;
}) {
  const [templates, setTemplates] =
    useState<WebsiteTemplate[] | null>(null);

  const [activeId, setActiveId] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    getTemplates(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setTemplates(data);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message);
        }
      });

    return () => controller.abort();
  }, []);

  if (error) {
    return <p className="p-10">{error}</p>;
  }

  if (!templates) {
    return <p className="p-10">Loading template...</p>;
  }

  const template =
    templates.find((item) => item.id === activeId)
    ?? templates[0];

  if (!template) {
    return <p className="p-10">No template found.</p>;
  }

  const themeStyle = {
    "--store-primary": template.theme.primaryColor,
    "--store-background": template.theme.backgroundColor,
    "--store-text": template.theme.textColor,
    "--store-hero": template.theme.heroColor
  } as CSSProperties;

  return (
    <TemplateContext.Provider value={template}>
      <div
        style={themeStyle}
        className="flex min-h-screen flex-col
                   bg-[var(--store-background)]
                   text-[color:var(--store-text)]"
      >
        {/* Template Switcher */}
        <div className="flex justify-end gap-3
                        border-b p-3 text-sm">

          <label htmlFor="template-select">
            Template:
          </label>

          <select
            id="template-select"
            value={template.id}
            onChange={(e) => {
              setActiveId(Number(e.target.value));
            }}
            className="rounded border bg-white px-3"
          >
            {templates.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        {children}

      </div>
    </TemplateContext.Provider>
  );
}

export function useTemplate() {
  const template = useContext(TemplateContext);

  if (!template) {
    throw new Error(
      "useTemplate must be used inside TemplateProvider"
    );
  }

  return template;
}