---
name: site-design-review
description: Review a design or copy change to the Place To Stand site before it is pushed. Use after changing anything under app/, src/ or public/ that a visitor sees, and whenever someone asks to check, review or grade a page's design.
---

# Site design review

The rules are in `docs/design-system.md`, "Site principles". Each names the
check that guards it; "review" means only your eyes do.

1. **Static checks.** `npm run format`, `npm run lint`, `npm run type-check`.
2. **Production build.** `npm run build && npm start`. If the dev server holds
   port 3000, use `npx next start -p 3100` and set `DESIGN_URL`,
   `A11Y_URL`, `VISUAL_URL` and `BUDGET_URL` to it.
3. **Design checks.** `npm run test:design`. Fix what fails. Change a
   threshold or add to an allow list only with the reason written beside it.
   When the new look is right, `npm run test:visual:update`.
4. **Look.** `npm run review:shots` writes every page at 390, 834 and 1440 to
   `review/<date>/` with a `REVIEW.md` checklist. Open every picture, not a
   sample, and check it against each principle. The checks miss what reads as
   a mistake: a heading that crowds its text, an odd wrap, a section that says
   little. Write what you found in `REVIEW.md`.
5. **Fix and repeat** until a full pass finds nothing. When you catch by eye
   something a check could have caught, extend the check.
6. **Report.** In the pull request: what was checked, what it caught, which
   principle drove each change, and any wording that needs approval. Do not
   change what the site promises without it.
