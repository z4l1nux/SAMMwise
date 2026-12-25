# Plan — Remove OWASP branding

1. `git rm public/logo.png public/Footer.png`.
2. `src/components/navbar.tsx`: drop the logo `<Image>`.
3. `src/components/footer.tsx`: drop the logo link; render `copyright` and
   `modelAttribution`.
4. `src/messages/{en,pt}.json`: `footer.copyright`, remove `footer.madeWith`, add
   `footer.modelAttribution`; `home.subtitle`; `meta.description`.
5. `src/pages/index.tsx`: home badge text.
6. `README.md`: logo, badge, structure listing, resources, acknowledgments, tail.
7. `__tests__/branding.test.ts`.
8. `CHANGELOG.md`, `specs/roadmap.md`.
