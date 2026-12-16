import type { WebsiteTemplate } from "@/types/template";

const API_URL = "/api/templates";

export async function getTemplates(
  signal?: AbortSignal
): Promise<WebsiteTemplate[]> {

  const response = await fetch(API_URL, {
    cache: "no-store",
    signal
  });

  if (!response.ok) {
    throw new Error("Failed to fetch templates");
  }

  return response.json();
}