@AGENTS.md

## Legal identity

**Detours Fleet Ops** is a registered Ontario business name of **SRV Freight Inc.** (registered October 18, 2026, valid until October 17, 2031).

Public copy — footer, Terms, Privacy, Cookie Notice, Account Agreement, Driver Disclosure — uses: “Detours Fleet Ops is a registered business name of SRV Freight Inc.” The contracting party is “SRV Freight Inc. o/a Detours Fleet Ops.” Do not publish the BIN or corporation number on the site.

Fleet customer invoices (POD → PDF in the mobile app) are issued by the trucking company, not by SRV Freight. Do not stamp this trade name on those PDFs.

## Homepage (Nov 1, 2026)

The live page is the yard-then-3D hybrid. Details and the crash history are in `docs/claude-reference.md`.

- First screen is the fixed live-bottom yard: `/media/yard-sideload.mp4` with poster `/media/yard-sideload.jpg`, rendered in `StorySections` (`YardBackdrop`) and started by `HeroYardVideo`. Tractor and rounded aluminum tub, loader beside the mid-body on the right. That clip stays on **desktop**. Phones use the poster still only — do not reintroduce the mobile yard loop without device proof. Do not swap the asset for another plant video.
- `SceneCanvas` mounts from `HomeEnhancer` after hydration (`next/dynamic`, `ssr: false`). It sits under the yard. `yardCover` keeps the photo and the `.story-rest` cream veil opaque through scroll progress `0.07`, then fades them out by `0.16`. `sceneProgress` holds the camera on the opening pose until that fade ends, then maps the rest of the page onto the flight.
- The plant in the 3D world is the wireframe `AsphaltPlant`. A generated dusk plant clip was tried in its place and removed the same day. Do not put that clip, or any third-party plant video, back on the grid.
- Do not GSAP-pin the hero. Pinning crashed hydration (`insertBefore` → “We hit a bump”). Do not paint `.blueprint-grid` on top of the yard photo. The grid is the 3D ground you enter after the fade.
- Reduced motion: no canvas, poster only, Lenis/GSAP skipped.
- `next.config.ts` long-caches `mp4` and `webm` with the other public assets. `app/layout.tsx` uses `overflow-x-clip` so the sticky navbar still works.

## Skill routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
- Author a backlog-ready spec/issue → invoke /spec

