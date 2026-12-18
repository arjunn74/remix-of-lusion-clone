import { createFileRoute } from "@tanstack/react-router";

const SITE_SRC = "/lusion.co/home.html";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lorem Ipsum — Interactive Experience" },
      {
        name: "description",
        content:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. An interactive WebGL experience.",
      },
      { property: "og:title", content: "Lorem Ipsum — Interactive Experience" },
      {
        property: "og:description",
        content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src={SITE_SRC}
      title="Lorem Ipsum interactive experience"
      className="fixed inset-0 h-full w-full border-0 bg-black"
      allow="autoplay; fullscreen; picture-in-picture"
    />
  );
}
