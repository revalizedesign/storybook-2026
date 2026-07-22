# Agents

- Storybook moves documentation from comments in code to descriptions in stories. `docs.description.component` documents the whole component; a variant (named export) demonstrates each state and its `docs.description.story` describes it; `.mdx` holds docs tied to no component. A comment in the code is a confession you didn’t demonstrate it in a story. Exceptions: `eslint-disable`, `@ts-expect-error`.
- Components in `src/components/ui/` are safe to modify.
- Use Context7 MCP to fetch current shadcn documentation before implementing any shadcn component pattern. Pin the library ID to `/mui/base-ui/v1.6.0`, since the generic shadcn entry mixes Radix and Base UI answers.
- Copy from ui.shadcn.com verbatim first, verify it works, then make one focused change at a time.
- All shadcn primitive stories use Lucide icons. The Revalize theme swaps with Font Awesome equivalents.
- Icon data is always a string, resolved at render via `Icon` (Lucide) or `Fa` (Font Awesome). Never pre-resolve a string into a raw component reference (e.g. `icons[name]`) and store that in a data structure — it can’t serialize to JSON and it’s the one form that actually can’t be data-driven.
- Do not add inline styles (`style={{ }}`). Use classes or plain strings.
- Do not override component sizing — let components render at their native size.
- Two font weights only: `font-normal` (default) and `font-semibold` (emphasis). Never `font-medium` or any other weight.
- Data belongs in JSON files, not hardcoded in JSX.
- Sort object keys and CSS properties alphabetically.
- There is one AppShell. Do not create alternative shells, frames, or layout wrappers. Extend AppShell when needed.
- Do not define reusable components inside story files. Components belong in `src/components/`. Exception: a component that must call a hook requiring a specific ancestor (context, provider) may be defined locally in the story file if it isn’t reusable elsewhere — match existing local helpers like `TeamSwitcher`/`NavUser` in `products-configureone.stories.jsx`.

# Writing style

- “Developer note: AppShell should already give you TooltipProvider so no need to add one.” is better than “Don't add a TooltipProvider — AppShell already provides one.” because it avoids a non-functional em-dash, avoids incorrect apostrophes, and clarifies intended audience and scope while sounding much more natural.
- “Not the only way to reach required information because it only appears on hover or focus.” is better than “Never the only way to reach required information.” because it avoids absolutes like “always” or “never” which perform poorly in context and prompts.

# Design

(To be defined in Stage 3 — see Roadmap)
