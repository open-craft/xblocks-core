# proto-problem-renderer (PROTOTYPE)

Throwaway, transport-free React + Paragon renderer for **one** single-select CAPA
problem shape, shared by two mounts of the same source:

| mount | repo / branch | adapter |
| --- | --- | --- |
| existing LMS unit iframe | `xblocks-core` `prototype/problem-shared-renderer` | `src/xblock_problem/assets/static/js/react/index.jsx` posts to `ajax_url` with the session cookie and CSRF token |
| native Learning unit content slot | `frontend-app-learning` `prototype/problem-native-adapter` | `src/prototype-problem/` reads the bridge handler and posts the check |

`ProblemRenderer` takes `{ view, busy, error, onSubmit, onReset }` only. It owns no
transport, no URL, no runtime and no iframe knowledge, and it imports no theme CSS.

## Build and hand over

Only source is versioned; `dist/` and the tarball are build output.

```bash
cd prototype/problem-renderer
npm install          # babel CLI and the React preset only; peers come from the hosts
npm run pack:local   # -> dist/ + opencraft-proto-problem-renderer-0.1.0.tgz
```

Install the **same tarball** in both hosts:

```bash
# LMS iframe adapter (xblocks-core worktree root)
npm install --workspace problem-xblock \
  ../prototype/problem-renderer/opencraft-proto-problem-renderer-0.1.0.tgz

# native Learning adapter
cd ~/work/opencraft/frontend-app-learning__worktrees/prototype-problem-native-adapter
npm install \
  ~/work/opencraft/xblocks-core__worktrees/prototype-problem-shared-renderer/prototype/problem-renderer/opencraft-proto-problem-renderer-0.1.0.tgz
```

Both hosts must resolve React 18.3 and `@openedx/paragon` 23.x themselves; the
package declares them as peers so exactly one copy of each is used by the page.

## Toolchain compared

| | xblocks-core iframe adapter | Learning native adapter |
| --- | --- | --- |
| build | webpack 5 + babel-loader (`webpack.react*.config.js`) | the site's own build |
| react / react-dom | 18.3.1 | 18.3.x |
| paragon | 23.23.2 | ^23 |
| renderer | `dist/index.js` (prebuilt, plain JS) + `dist/problem-renderer.css` | same files |

The package ships prebuilt plain JS on purpose: webpack's babel rule excludes
`node_modules`, so a JSX package would not compile in the iframe adapter.
The build targets browsers, so `dist/index.js` is CommonJS: both hosts' bundlers
and Jest consume it without a transform for `node_modules`.
