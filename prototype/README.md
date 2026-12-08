# Two mounts, one problem renderer (PROTOTYPE)

Throwaway branch `prototype/problem-shared-renderer`, based on the verified
`prototype/problem-paragon-roundtrip` (`6d51eba`). Not production code, not
merged, not pushed.

The question: can **one** React + Paragon renderer for a single-select CAPA
problem run in the **existing LMS unit iframe** and **natively in a frontend-base
Learning unit content slot**, and show the same answer, feedback, attempts and
theme when the learner submits in either mount?

## Shape

```
prototype/problem-renderer/            shared package @opencraft/proto-problem-renderer
  src/index.jsx                        ProblemRenderer({ view, busy, error, onSubmit, onReset })
  src/problem-renderer.css             layout only, no tokens, no Paragon theme CSS
  index.d.ts                           view + props types

src/xblock_problem/_prototype_react_view.py
  build_view()                         the view-data builder, unchanged from the roundtrip branch
  read_response()                      read-only bridge: view + CSRF cookie value, GET only
  build_fragment() / attach_to_response()   the existing iframe mount, unchanged gating

src/xblock_problem/block.py
  @XBlock.handler problem_react_view   thin handler calling read_response
  student_view / handle_ajax hunks     unchanged from the roundtrip branch

src/xblock_problem/assets/static/js/react/index.jsx
  LMS adapter                          session cookie + CSRF token + react_view=1, Paragon CSS
```

The Learning adapter lives in `frontend-app-learning` on
`prototype/problem-native-adapter`: a widget that `REPLACE`s
`org.openedx.frontend.slot.learning.unitContent.v1` `defaultContent` for the one
opted-in unit and renders `ContentIFrame` untouched for every other unit.

## Gating (fail-closed, one block)

Both mounts need the same two settings on the LMS:

```bash
XBLOCKS_CORE_PROBLEM_REACT_RENDERER=1
XBLOCKS_CORE_PROBLEM_REACT_BLOCK_ID=block-v1:ParagonProto+RoundTrip+2026_11_24+type@problem+block@problem1
```

Missing flag, missing/blank allow-list or any other usage key: legacy HTML and
legacy action payloads, byte for byte, and the bridge returns 404. The one
supported shape is a single `<multiplechoiceresponse>` with one `<choicegroup>`
of at least two choices; `problem2` in the scratch course (`stringresponse`) is
the fallback case.

## Build and transfer (same renderer source, two hosts)

```bash
cd prototype/problem-renderer
npm install
npm run pack:local                    # dist/ + opencraft-proto-problem-renderer-0.1.0.tgz

cd <xblocks-core worktree root>
npm install --workspace problem-xblock prototype/problem-renderer/opencraft-proto-problem-renderer-0.1.0.tgz
npm run build --workspace problem-xblock    # webpack legacy + ProblemReactDisplay.js

# native Learning adapter
cd ~/work/opencraft/frontend-app-learning__worktrees/prototype-problem-native-adapter
npm install ~/work/opencraft/xblocks-core__worktrees/prototype-problem-shared-renderer/prototype/problem-renderer/opencraft-proto-problem-renderer-0.1.0.tgz
```

Both hosts resolve React 18.3 and Paragon 23.x themselves; the package declares
them as peers, so one copy of each is used per page. The `file:` dependency entry
is not committed: the tarball is build output, so `npm install` writes the entry
locally. Until then, imports of the package do not resolve, by design.

## Check commands (not run here)

```bash
# xblocks-core: Python + bundle
tox -e py312-django52 -- src/xblock_problem/tests/test_capa_block.py
npm run build --workspace problem-xblock

# frontend-app-learning: types, lint, unit tests, site build
npx tsc --noEmit
npm run lint
npm test -- src/prototype-problem
npm run build
```

## Scratch course and learner state

| what | key |
| --- | --- |
| course | `course-v1:ParagonProto+RoundTrip+2026_11_24` |
| opted-in unit (vertical) | `block-v1:ParagonProto+RoundTrip+2026_11_24+type@vertical+block@vertical1` |
| opted-in problem | `block-v1:ParagonProto+RoundTrip+2026_11_24+type@problem+block@problem1` |
| neighbour, legacy fallback | `...type@problem+block@problem2` |

The unit currently holds **both** problems. The native mount replaces the whole
unit's content, so before a native run the unit must contain only the opted-in
problem (move `problem2` to a neighbouring unit in Studio); otherwise the native
mount would hide it. That is the prototype's "no mixed units" rule, not a general
block-level slot framework.

## Browser check (the point of the prototype)

1. Learning at `http://apps.local.openedx.io:2000/learning/course/<course>/courseware/...`
   on the opted-in unit: native renderer, no unit iframe.
2. Choose an answer and submit. Record status, notification/feedback, score,
   attempts, selected answer.
3. Open the LMS unit iframe document
   `http://local.openedx.io:8000/xblock/<vertical1 usage key>?view=student_view&preview=0&...`
   (same learner) and reload: the iframe mount must show the same answer,
   feedback, score and attempts, and the legacy neighbours unchanged.
4. Theme: the native renderer must pick up the site's Paragon theme (compare its
   button/heading tokens with the surrounding Learning UI); the iframe mount keeps
   Paragon's default theme, since a unit iframe has no site theme.

## Constraints found in this environment (2026-12-08)

- `xblock_problem` in the running LMS resolves to
  `/openedx/wgu-legacy-proto/xblock_problem`, a container-local shadow copy left by
  an earlier demo, ahead of `/mnt/xblocks-core/src`. Any live run of this branch
  needs that shadow removed or replaced, then an LMS restart — deliberately not
  done here.
- The Learning MFE at `apps.local.openedx.io:2000` is served by the Tutor MFE
  container image, not from `frontend-app-learning`. Observing the native adapter
  needs a site dev server on port 2000 (which that container holds) or a rebuilt
  MFE image, and `npm install` of the tarball.
- The MFE calls the LMS cross-origin. The bridge hands back the browser's CSRF
  cookie value (the same value `xblock_view` returns) so the standard Django CSRF
  check still runs on `problem_check`; the LMS dev settings already trust
  `http://apps.local.openedx.io:2000` for CORS with credentials and CSRF.
