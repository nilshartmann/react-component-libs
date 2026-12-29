import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/404")({
  component: () => <p>This page could not be found.</p>,
});
