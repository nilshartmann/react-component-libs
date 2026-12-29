import { Main, Sidebar, TwoColumnLayout } from "@/components/GridLayout";
import Categories from "@/app/[[...categorySlug]]/Categories";
import { getCategorySlug, IPageParams } from "@/app/[[...categorySlug]]/params";
import { ReactNode } from "react";
import Contributors from "@/app/[[...categorySlug]]/Contributors";

type LayoutProps = {
  params: Promise<IPageParams>;
  children: ReactNode;
};

export default async function Layout({ params, children }: LayoutProps) {
  const categorySlug = getCategorySlug(await params);

  return (
    <TwoColumnLayout>
      <Main>{children}</Main>
      <Sidebar>
        <Contributors />
        <Categories active={categorySlug} />
      </Sidebar>
    </TwoColumnLayout>
  );
}
