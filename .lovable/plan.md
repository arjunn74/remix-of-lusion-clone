# Plan

## Outcome

Bring the user-authorized Lusion-clone experience into this project’s existing TanStack Start app. Keep its actual interactive and WebGL animation behavior, replace visible copy with lorem ipsum, replace the “Our Work” and reel imagery with the previously generated alternatives, and remove unrelated scraped-site extras.

## Steps

1. Re-fetch and inspect the repository. Identify the main page flow, animation entry points, project pages, and assets. Keep the existing app framework, and exclude crawl artifacts, tracking, bot checks, and unrelated social embeds.
2. Port the relevant pages and styling into the existing app, preserving navigation and user-facing interactions. Replace visible headings, paragraphs, labels, buttons, and project copy with lorem ipsum while leaving functional controls understandable where needed.
3. Retrieve the earlier generated work and reel images if their render jobs are still available, then use them in place of the captured imagery. If those jobs have expired, pause before spending credits on replacement renders. Keep binary app media in the project’s asset storage and reference its saved pointers.
4. Inspect the animation code and tune its actual runtime behavior rather than flattening it into static markup: preserve WebGL/canvas effects, avoid unnecessary work when off-screen, and address measurable loading or frame-time bottlenecks.
5. Verify the integrated page and relevant navigation in the preview, confirm the new imagery and visible lorem ipsum copy, exercise representative animations, and check for runtime, build, and asset-loading errors. Report any performance limits that cannot be confirmed on the preview hardware.

## Technical details

- Keep `src/routes/index.tsx` as the `/` route and preserve TanStack Start’s existing router and root layout.
- Import only source modules and assets needed for the captured experience; do not copy the repository wholesale or restore tracking and challenge scripts.
- Check animation behavior in a real browser preview. A successful compile alone will not count as verification of WebGL or motion.
- Retrieve prior image outputs before considering new generation; request approval if new renders would require additional credit spend.