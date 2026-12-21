# OrbisDeck OS

OrbisDeck OS is a lightweight React + TypeScript console interface and shell for
[OrbisDesk](https://github.com/jl-casella/OrbisDesk). It is designed to provide a
controller-friendly, Steam Deck-inspired Deck Mode experience; it is not the
OrbisDesk runtime and does not launch games on its own.

## Development

```sh
npm ci
npm run dev
```

Create a production build with `npm run build`. The GitHub Actions workflow runs
the same clean install and build on every push and pull request.

## Interface features

- Arabic RTL and English LTR interface; use the language control in the top bar.
- Keyboard navigation with arrow keys, Enter, Escape, and Q.
- Gamepad navigation through the browser Gamepad API. The quick settings panel
  toggles DualShock and Xbox button labels.
- Separate game and app library filters, with internal/USB storage labels.
- Example launch profile in `profiles/sample-game.json`.

The launch contract is defined in `src/lib/launch.ts`. It accepts a profile
containing the Windows executable path, graphics backend (DXVK, WineD3D, or
OpenGL), Windows version, and storage location. Launch requests identify their
target as a `game` or `app`; `launchGame`, `launchApp`, `listGames`, and
`listApps` are available alongside the generic bridge methods.

## Connecting to OrbisDesk

By default, OrbisShell shows **Mock mode** and only previews launch requests in
the browser. For an HTTP bridge, set `VITE_ORBISDESK_URL` to the OrbisDesk bridge
base URL before building:

```sh
VITE_ORBISDESK_URL=http://127.0.0.1:8080 npm run build
```

The HTTP bridge is expected to expose `GET /api/status`, `GET /api/titles`,
`POST /api/launch`, and `POST /api/stop`. A native host or OrbisDesk webview can
instead expose `window.orbisDesk` with `launch`, `stop`, `listTitles`, and
`checkConnection` methods. JSON examples are available in `profiles/`.

To connect a built shell, copy or host the contents of `dist/` from OrbisDesk
and point it to the OrbisShell entry page. Configure `VITE_ORBISDESK_URL` for
the HTTP connection or inject `window.orbisDesk` in the host webview.

## GitHub Actions artifacts

After a successful push or pull request build, open the run under **Actions**,
then download the `orbishell-dist` artifact. It contains the complete `dist/`
folder ready to host or use as web content in OrbisDesk. It is not a PS4
`.pkg`; see [PS4 `.pkg` packaging](docs/PS4-PKG.md) for the current limits and
local integration guidance.

## GitHub Pages deployment

To enable deployment, open **Settings → Pages** and set **Source** to
**GitHub Actions**. Every push to `main` (including merges) builds the project
and deploys it to [https://z8d7ntzhfr-dotcom.github.io/OrbisShell/](https://z8d7ntzhfr-dotcom.github.io/OrbisShell/).
The Vite build uses relative asset paths so it also works under the repository
path on GitHub Pages.

## License

OrbisShell is licensed under the GNU General Public License, version 3 or (at
your option) any later version. See [LICENSE](LICENSE). OrbisDesk and its
components retain their own licenses and notices; see the upstream
[OrbisDesk license information](https://github.com/jl-casella/OrbisDesk#license).