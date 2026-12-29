import type { ICategoryDescription } from "@/data/get-app-data";
import LinkButton from "@/components/LinkButton";
import clsx from "clsx";
import { H3 } from "@/components/Heading";
import { SidebarItem } from "@/components/GridLayout";
type CategoriesProps = {
  active?: string;
  categories: ICategoryDescription[];
};
export default function Categories({ active, categories }: CategoriesProps) {
  return (
    <SidebarItem>
      <div className={"text-center mb-3"}>
        <H3>Filter by Category</H3>
      </div>
      {categories.map((p) => {
        const className = clsx("text-center block", {
          "font-bold bg-primarylight": active === p.slug,
        });

        return (
          <LinkButton
            key={p.slug}
            additionalClassnames={className}
            to={`/${p.slug}`}
          >
            {p.title}
          </LinkButton>
        );
      })}
      <div className={"border-t-2 border-t-grey-2 mt-3 pt-1"}>
        <LinkButton additionalClassnames={"text-center block"} to={"/archived"}>
          Archived libraries
        </LinkButton>
      </div>
    </SidebarItem>
  );
}
