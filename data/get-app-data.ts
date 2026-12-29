import * as path from "path";
import slugify from "slugify";
import fs from "fs";

export type ICategoryDescription = {
  title: string;
  slug: string;
};

export type IComponentData = {
  name: string;
  url: string;
  category: ICategoryDescription;
  tags: string[];
  description: string;
};

const componentsFile = path.join(process.cwd(), "data/components.txt");
const archivedComponentsFile = path.join(
  process.cwd(),
  "data/components-archived.txt",
);
console.log("componentsFile", componentsFile);

function slugForCategory(title: string) {
  return clean(slugify(title)).toLowerCase();
}

function clean(t: string) {
  return t.replaceAll("(", "").replaceAll(")", "").replaceAll('"', "");
}

function loadComponentData(file: string) {
  const componentDescriptions: IComponentData[] = [];
  const newDescription = () =>
    ({ tags: [], description: "" }) as Partial<IComponentData>;
  let currentDescription = newDescription();

  const storeCurrentPost = () => {
    if (
      currentDescription.name &&
      currentDescription.description &&
      currentDescription.category &&
      currentDescription.url
    ) {
      componentDescriptions.push(
        currentDescription as unknown as IComponentData,
      );
    }
    currentDescription = newDescription();
  };
  // read contents of the file

  const data = fs.readFileSync(file, { encoding: "utf-8" });

  // split the contents by new line
  const lines = data.split(/\r?\n/);

  // print all lines
  lines.forEach((line: string) => {
    line = line.trim();
    if (line.startsWith("---")) {
      storeCurrentPost();
    } else if (line.trim().startsWith("#")) {
      return;
    } else if (line.toLowerCase().startsWith("name:")) {
      currentDescription.name = line.substring("name:".length).trim();
    } else if (line.toLowerCase().startsWith("url:")) {
      currentDescription.url = line.substring("url:".length).trim();
    } else if (line.toLowerCase().startsWith("category:")) {
      const d = line.substring("category:".length).trim();
      currentDescription.category = {
        title: d,
        slug: slugForCategory(d),
      };
    } else if (line.toLowerCase().startsWith("tags:")) {
      currentDescription.tags = line
        .substring("tags:".length)
        .trim()
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0);
    } else if (line.toLowerCase().startsWith("description:")) {
      currentDescription.description = line
        .substring("description:".length)
        .trim();
    } else if (line === "") {
      currentDescription.description = currentDescription.description + "\n";
    } else {
      currentDescription.description = currentDescription.description + line;
    }
  });

  storeCurrentPost();

  return componentDescriptions;
}

export type ICategoryData = {
  title: string;
  slug: string;

  components: IComponentData[];
};

export function categoryBySlugFilter(slug: string) {
  return (cat: ICategoryData) => slug === cat.slug;
}

function setupAppData(file: string): ICategoryData[] {
  const allLibrariesTitle = "All libraries";
  const componentDescriptions = loadComponentData(file);
  const result: ICategoryData[] = [
    {
      title: allLibrariesTitle,
      slug: "",
      components: componentDescriptions,
    },
  ];

  const getOrCreateCategory = (c: ICategoryDescription): ICategoryData => {
    let category = result.find(categoryBySlugFilter(c.slug));
    if (!category) {
      category = {
        title: c.title,
        slug: c.slug,
        components: [],
      };
      result.push(category);
    }
    return category;
  };

  componentDescriptions.forEach((cd) => {
    const page: ICategoryData = getOrCreateCategory(cd.category);
    page.components.push(cd);
  });

  result.sort((r1, r2) =>
    r1.title === allLibrariesTitle
      ? -1
      : r2.title === allLibrariesTitle
        ? 1
        : clean(r1.title).localeCompare(clean(r2.title)),
  );

  result.forEach((r) => {
    r.components.sort((a, b) => a.name.localeCompare(b.name));
  });

  return result;
}

const appData = setupAppData(componentsFile);
export function getAppData() {
  return appData;
}

const archivedData = setupAppData(archivedComponentsFile).filter(
  (category) => category.slug !== "",
);
export function getArchivedData() {
  return archivedData;
}
