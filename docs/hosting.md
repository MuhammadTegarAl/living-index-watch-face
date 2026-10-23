# Public prototype hosting

The prototype is published through GitHub Pages from `MuhammadTegarAl/living-index-preview`, a public repository containing only compiled browser assets and the printable proof. Source, design references and research remain in the private `living-index-watch-face` repository.

Public URL: https://muhammadtegaral.github.io/living-index-preview/

Vite uses relative asset URLs so fonts, JavaScript, CSS and the printable proof work under the Pages project path. Browser-local preferences stay local to each visitor. No backend or sensor integration is added.

## Updating the deployment

1. Run `pnpm test` and `pnpm build` inside `prototype/`.
2. Copy only `prototype/dist/client/` contents to a checkout of the public preview repository. Retain `.nojekyll`.
3. Commit and push the generated files to that repository's `main` branch.
4. Wait for the Pages deployment to succeed and verify the HTTPS URL.

Pushing the private source repository alone does not deploy. No cross-repository token or paid build service is configured. The public repository's `DEPLOYMENT.json` records the corresponding private source commit.
