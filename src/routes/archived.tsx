import { createFileRoute } from "@tanstack/react-router";
import { loadArchivedPage } from "@/data/server-fns";
import CategoryList from "@/components/CategoryList";
import LinkButton from "@/components/LinkButton";
import { H2 } from "@/components/Heading";

export const Route = createFileRoute("/archived")({
  loader: () => loadArchivedPage(),
  component: ArchivedPage,
});

function ArchivedPage() {
  return (
    <main className="pt-6 space-y-4">
      <H2>Archived libraries</H2>
      <p>
        These libraries are discontinued, archived or no longer available. They
        are listed here for reference only, so links might not work anymore.
      </p>
      <LinkButton to="/" additionalClassnames="inline-block">
        Back to all libraries
      </LinkButton>
      {Route.useLoaderData().map((c) => (
        <CategoryList key={c.slug} category={c} />
      ))}
    </main>
  );
}
