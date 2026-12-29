import { getArchivedData } from "@/data/get-app-data";
import CategoryList from "@/app/[[...categorySlug]]/CategoryList";
import LinkButton from "@/components/LinkButton";
import { H2 } from "@/components/Heading";

export default function ArchivedPage() {
  return (
    <main className={"pt-6 space-y-4"}>
      <H2>Archived libraries</H2>
      <p>
        These libraries are discontinued, archived or no longer available. They
        are listed here for reference only, so links might not work anymore.
      </p>
      <LinkButton to={"/"} additionalClassnames={"inline-block"}>
        Back to all libraries
      </LinkButton>
      {getArchivedData().map((category) => (
        <CategoryList key={category.slug} category={category} />
      ))}
    </main>
  );
}
