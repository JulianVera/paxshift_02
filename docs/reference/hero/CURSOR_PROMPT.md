# Hero — direct visual implementation reference

This is the design iteration we want to validate. The existing brief, approved English copy, technical architecture and Business areas remain unchanged.

Read the current spec, plan, and this reference. Review previews/hero-desktop-concept.png and previews/hero-mobile-concept.png as generated target visual compositions (not browser screenshots). Open index.html as an approximate markup/CSS guide; it was not browser-tested here. Use the code as a starting point and compare the actual rendered Astro implementation to the visual concepts. Do not copy it wholesale or claim it was tested. The route is deliberately drawn separately for desktop and mobile, and the floating booking interface is an illustrative, noninteractive UI fragment.

Only revise the Hero (and, if necessary for alignment, minimal header spacing). Do not change Business areas, other sections, dependency versions or existing working links. Keep the existing header contact treatment unless Julián explicitly approves a change; the mockups show a filled CTA as a visual variation.

- Retain the current approved copy: eyebrow, H1, description, Let's talk, See our services, tagline. The eyebrow goes above the headline. Keep the offer and CTAs readable and visually dominant.
- Use assets/hero-passenger.png and assets/hero-aircraft.png. These are new, unique hero photos; do not reuse the photos from Business areas. Integrate into the existing Astro image optimization workflow.
- Follow the precise desktop reference: huge editorial headline left, portrait at upper right, aircraft image lower center overlapping the portrait, compact UI fragment floating between the text and images. Maintain space around all elements; the flow is not a text section followed by an image banner.
- The coral line and its nodes connect the elements without crossing the face, text or sample UI. Use the provided paths as a starting point and maintain responsive anchors. Adjust until the line stays out of the face, text and illustrative controls at actual breakpoints. The labels are optional if they interfere with spacing.
- At tablet and mobile widths, use the compact independent collage: text and contact actions first, then portrait plus secondary image and mini UI. Do not force desktop absolute positions on mobile. Preserve meaningful DOM order and no horizontal scrolling.
- Use the original Paxshift logo if available, existing links, existing official brand tokens and typeface. Never invent destinations.
- Keep the illustrative booking fragment explicitly noninteractive, with an accessible description. Do not implement a booking flow or imply it is actual client work.
- Use Superpowers for scoped planning and verification, Context7 for framework APIs only as needed. Follow the existing project's constraints.
- Verify 360, 390, 768, 1024 and 1440 px before presenting. Run existing tests, astro check, and build. Provide desktop and mobile screenshots. Stop for Julián's approval without implementing other sections or publishing.
