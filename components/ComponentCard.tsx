import type { RenderedCategory } from "@/data/server-fns";
import Container from "@/components/Container";
import LinkButton from "@/components/LinkButton";
import { H3 } from "@/components/Heading";
type CategoryProps = {
  component: RenderedCategory["components"][number];
};

export default function ComponentCard({ component }: CategoryProps) {
  return (
    <Container renderAs={"article"}>
      <div className={"space-y-4"}>
        <div
          className={
            "border-b-[1px] border-b-main text-grey-3 flex justify-between items-center"
          }
        >
          <H3>{component.name}</H3>
          <LinkButton
            to={component.url}
            small
            additionalClassnames={" align-middle inline mb-3"}
          >
            Homepage
          </LinkButton>
        </div>

        <div dangerouslySetInnerHTML={{ __html: component.descriptionHtml }} />
      </div>
    </Container>
  );
}
