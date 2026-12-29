import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useLocation,
} from "@tanstack/react-router";
import "@fontsource-variable/nunito-sans";
import "../globals.css";
import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "React Component Libs" },
      { name: "description", content: "Collection of libraries for React" },
    ],
    links: [{ rel: "icon", href: "/favicon.ico" }],
  }),
  component: Root,
  notFoundComponent: () => <p>This page could not be found.</p>,
});

function Root() {
  // 404.html is served for arbitrary URLs, so it must not hydrate
  const isNotFoundPage = useLocation().pathname.startsWith("/404");
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-white font-sans antialiased">
        <div className="container mx-auto">
          <div className="p-3">
            <PageHeader>React Libraries (components and other)</PageHeader>
            <Outlet />
            <PageFooter />
          </div>
        </div>
        {!isNotFoundPage && <Scripts />}
      </body>
    </html>
  );
}
