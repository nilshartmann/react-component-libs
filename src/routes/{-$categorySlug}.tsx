import { createFileRoute } from "@tanstack/react-router";
import { loadCategoryPage } from "@/data/server-fns";
import { Main, Sidebar, TwoColumnLayout } from "@/components/GridLayout";
import Categories from "@/components/Categories";
import CategoryList from "@/components/CategoryList";
import Contributors from "@/components/Contributors";

export const Route = createFileRoute("/{-$categorySlug}")({
  loader: ({ params }) => loadCategoryPage({ data: params.categorySlug ?? "" }),
  component: CategoryPage,
});

function CategoryPage() {
  const { categories, navigation, contributors } = Route.useLoaderData();
  const { categorySlug = "" } = Route.useParams();
  return (
    <TwoColumnLayout>
      <Main>
        <div className="space-y-4">
          {categories.map((c) => (
            <CategoryList key={c.slug} category={c} />
          ))}
        </div>
      </Main>
      <Sidebar>
        <Contributors contributors={contributors} />
        <Categories active={categorySlug} categories={navigation} />
      </Sidebar>
    </TwoColumnLayout>
  );
}
