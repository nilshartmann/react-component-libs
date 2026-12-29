import type { RenderedCategory } from "@/data/server-fns";
import { H2 } from "@/components/Heading";
import ComponentCard from "@/components/ComponentCard";

type CategoryListProps = {
  category: RenderedCategory;
};

export default function CategoryList({ category }: CategoryListProps) {
  return (
    <div className={"space-y-4"}>
      <H2>{category.title}</H2>
      {category.components.map((c) => (
        <ComponentCard key={c.url} component={c} />
      ))}
    </div>
  );
}
