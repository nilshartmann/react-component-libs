import { createServerFn } from "@tanstack/react-start";
import { staticFunctionMiddleware } from "@tanstack/start-static-server-functions";
import { notFound } from "@tanstack/react-router";
import { remark } from "remark";
import html from "remark-html";
import {
  getAppData,
  getArchivedData,
  type ICategoryData,
} from "./get-app-data";
import { getContributors } from "./get-contributors";

async function render(category: ICategoryData) {
  return {
    title: category.title,
    slug: category.slug,
    components: await Promise.all(
      category.components.map(async (c) => ({
        name: c.name,
        url: c.url,
        descriptionHtml: String(
          await remark().use(html).process(c.description),
        ),
      })),
    ),
  };
}
export type RenderedCategory = Awaited<ReturnType<typeof render>>;

export const loadCategoryPage = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .middleware([staticFunctionMiddleware])
  .handler(async ({ data: slug }) => {
    const all = getAppData();
    const selected = all.find((c) => c.slug === slug);
    if (!selected) throw notFound();
    return {
      categories: await Promise.all(
        (slug ? [selected] : all.filter((c) => c.slug !== "")).map(render),
      ),
      navigation: all.map(({ title, slug }) => ({ title, slug })),
      contributors: getContributors(),
    };
  });

export const loadArchivedPage = createServerFn({ method: "GET" })
  .middleware([staticFunctionMiddleware])
  .handler(() => Promise.all(getArchivedData().map(render)));
