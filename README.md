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
OpenGL), and Windows version. A host application can expose the asynchronous
`window.orbisDesk.launch(request)` bridge; until then, launch requests report
that the bridge is unavailable instead of pretending to start a title.

## License

OrbisShell is licensed under the GNU General Public License, version 3 or (at
your option) any later version. See [LICENSE](LICENSE). OrbisDesk and its
components retain their own licenses and notices; see the upstream
[OrbisDesk license information](https://github.com/jl-casella/OrbisDesk#license).