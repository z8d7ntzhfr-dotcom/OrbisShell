# PS4 `.pkg` packaging

OrbisShell does not build or sign PS4 `.pkg` files. It is a React/Vite web
application: `npm run build` produces the static `dist/` directory. The
`Build` workflow uploads that directory as `orbishell-dist`, and the Pages
workflow deploys that same directory. This repository has no PS4 packaging
tooling, package workflow, or signing configuration.

## Use the GitHub Pages build

If your OrbisDesk setup supports loading a remote web page, configure its
webview to open
[the OrbisShell Pages URL](https://z8d7ntzhfr-dotcom.github.io/OrbisShell/).
The page and its assets require network access. `VITE_ORBISDESK_URL` configures
the OrbisDesk HTTP bridge; it is not the URL of the OrbisShell page.

## Prepare content for a local OrbisDesk package

Run `npm ci && npm run build`, or download the `orbishell-dist` artifact from a
successful Actions build. Use the resulting `dist/` files as web content in
the location supported by your OrbisDesk setup, and configure its webview to
open `index.html`. Then create `OrbisDesk.pkg` using OrbisDesk's own documented
PS4 packaging process. OrbisShell does not generate, sign, or publish that
package; consult the [OrbisDesk project](https://github.com/jl-casella/OrbisDesk)
for its packaging requirements.
