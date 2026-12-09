# Nested-iframe problem mount (PROTOTYPE)

Throwaway branch `prototype/problem-nested-iframe`, based on
`prototype/problem-shared-renderer-test` (`6152997`), which is the shared-renderer
branch rebased onto the installed xblocks-core `0e81e4a`. Not production code, not
merged, not pushed.

The question: can one ProblemBlock render a React + Paragon problem in **its own
iframe**, inside a unit that keeps every other block, while the child page holds no
LMS credentials at all?

The earlier branches answered adjacent questions: a React mount inside the unit
iframe (`prototype/problem-paragon-roundtrip`, `...-numeric`) and a **native**
frontend-base Learning mount that replaced the whole unit content
(`prototype/problem-shared-renderer` / Learning `prototype/problem-native-adapter`).
The native mount could not coexist with other blocks. This one can.

## Shape

```
Learning page (frontend-app-learning, apps.local.openedx.io:2000)
  └─ unit content iframe                    LMS page, local.openedx.io:8000
       ├─ Video block                       unchanged legacy block
       ├─ ProblemBlock                      this branch
       │    ├─ <div class="xblock-problem-iframe">
       │    │    └─ <iframe src=CHILD>       nested iframe (new)
       │    │         └─ ProblemApp          frontend-base route in the Learning
       │    │            └─ ProblemRenderer  site build, chromeless, no LMS calls
       │    └─ ProblemIframeBridge.js        runs on the LMS page, talks CAPA
       └─ HTML block                        unchanged legacy block
```

Two processes, one per side, and each owns one thing:

- **child page** (`frontend-app-learning`, branch `prototype/problem-app-iframe`):
  a thin chromeless route that renders the shared `@opencraft/proto-problem-renderer`
  from the view the block sends it. It has no cookie, no CSRF token, no URL and no
  fetch of its own;
- **bridge** (`src/xblock_problem/assets/static/js/react-iframe/bridge.js`): created
  per block from this fragment's init args and bound to that one `<iframe>`. It keeps
  the session cookie, reads the existing `csrftoken` cookie and posts to the existing
  `xmodule_handler` route with `react_view=1`. No endpoint, CORS grant or credential
  is added.

### Messages (one iframe, exact origins)

| From child | Meaning | From bridge |
| --- | --- | --- |
| `problem-iframe:ready` | page mounted | `problem-iframe:view` (view, no `ajax_url`) |
| `problem-iframe:submit` + `answer` | learner pressed Submit | `problem-iframe:view` or `problem-iframe:error` |
| `problem-iframe:reset` | learner pressed Reset | `problem-iframe:view` or `problem-iframe:error` |
| `problem-iframe:resize` + `height` | content height changed | – |

The bridge accepts a message only when `event.source === iframe.contentWindow` **and**
`event.origin === childOrigin`, and posts only with `childOrigin` as targetOrigin.
The child accepts a message only from `window.parent` with the `parentOrigin` query
parameter the block put in its URL, and sizes/answers only to that origin.

## Gating (fail-closed, one block)

```bash
XBLOCKS_CORE_PROBLEM_REACT_RENDERER=1
XBLOCKS_CORE_PROBLEM_REACT_BLOCK_ID=block-v1:ParagonProto+RoundTrip+2026_11_24+type@problem+block@problem1
XBLOCKS_CORE_PROBLEM_APP_URL=http://apps.local.openedx.io:1994/proto/problem
XBLOCKS_CORE_PROBLEM_PARENT_ORIGIN=http://local.openedx.io:8000
```

Missing flag, missing/blank allow-list, a missing or unusable app URL or parent
origin, any other usage key, or an unsupported problem shape: legacy HTML and legacy
action payloads, byte for byte. The one supported shape is a single
`<multiplechoiceresponse>` with one `<choicegroup>` of at least two choices;
`problem2` in the scratch course (`stringresponse`) stays legacy.

The child origin is derived server-side from `XBLOCKS_CORE_PROBLEM_APP_URL`; the
parent origin is explicit because the child validates it. Neither comes from the
request.

## What changed on this branch

```
src/xblock_problem/_prototype_react_view.py   build_fragment builds the iframe + bridge init args
                                              (view, childOrigin, blockId); view builder unchanged
src/xblock_problem/block.py                   prototype hunks unchanged, except the read-only
                                              problem_react_view handler is gone: nothing needs it
src/xblock_problem/assets/static/js/react-iframe/bridge.js
                                              the LMS-side bridge (vanilla JS, no React)
src/xblock_problem/assets/webpack.react.config.js
                                              entry ProblemIframeBridge; the in-page React entry is gone
src/xblock_problem/assets/static/js/react/    deleted: the renderer no longer mounts on the LMS page
prototype/problem-renderer/                   unchanged shared renderer package, used by the child page
```

## Build and transfer

```bash
# LMS-side bridge (outputs src/xblock_problem/public/js/ProblemIframeBridge.js)
cd <worktree>/src/xblock_problem/assets
npx webpack --config=webpack.react.config.js      # or npm run build-react from the workspace root

# shared renderer tarball for the child page
cd <worktree>/prototype/problem-renderer
npm run pack:local                                # opencraft-proto-problem-renderer-0.1.0.tgz
```

In this environment the LMS imports `xblock_problem` from `/mnt/xblocks-core/src`
(the host's main checkout, which must not be switched). The prototype was delivered
without touching it: copy the package to a container-local path, prepend it to
`sys.path` and set the gate through a `.pth` file, then restart the LMS:

```bash
docker cp <worktree>/src/xblock_problem tutor_main_dev-lms-1:/openedx/proto/xblocks-core/src/xblock_problem
docker exec tutor_main_dev-lms-1 bash -lc 'cat > /openedx/venv/lib/python3.12/site-packages/0-opencraft-proto.pth <<"EOF"
import os, sys; os.environ.setdefault("XBLOCKS_CORE_PROBLEM_REACT_RENDERER", "1"); os.environ.setdefault("XBLOCKS_CORE_PROBLEM_REACT_BLOCK_ID", "block-v1:ParagonProto+RoundTrip+2026_11_24+type@problem+block@problem1"); os.environ.setdefault("XBLOCKS_CORE_PROBLEM_APP_URL", "http://apps.local.openedx.io:1994/proto/problem"); os.environ.setdefault("XBLOCKS_CORE_PROBLEM_PARENT_ORIGIN", "http://local.openedx.io:8000"); sys.path.insert(0, "/openedx/proto/xblocks-core/src")
EOF'
docker restart tutor_main_dev-lms-1
```

Restore by removing `/openedx/proto` and that `.pth`, then restarting the LMS.
`0-` sorts before the editable `.pth`, so the copy wins while it exists.

## Scratch course and learner state

| what | key |
| --- | --- |
| course | `course-v1:ParagonProto+RoundTrip+2026_11_24` |
| unit | `block-v1:ParagonProto+RoundTrip+2026_11_24+type@vertical+block@vertical1` |
| opted-in problem | `block-v1:...type@problem+block@problem1` (single select, correct answer Beta) |
| legacy neighbour | `...type@problem+block@problem2` (`stringresponse`) |
| temporary blocks used for the run | `...type@video+block@scratchvideo2`, `...type@html+block@scratchhtml2` |

For the run the unit was temporarily ordered Video, Problem, HTML. The unit's
children were restored to `problem1, problem2` afterwards, and the HTML/video blocks
were removed. The scratch course stores structure versions per app: writes made with
the LMS modulestore are not visible to the CMS until it republishes, and vice versa
(see constraints). Two unreferenced block definitions (`scratchvideo2`,
`scratchhtml2`) remain in the LMS's active structure version; they are not in any
unit and cannot be opened from the course.

The one authorised submission (staff user `edx`, scratch problem only) changed the
answer to Alpha and took attempts 10 → 11; that learner state was left as is.

## Browser check (what was run, 2026-12-09)

1. LMS unit page `/xblock/<vertical1>?view=student_view&preview=0`: Video block,
   then the 531px nested iframe with the Paragon problem (Alpha checked after the
   submission, `Incorrect — Incorrect (0/1 point)`, 11 attempts), then the HTML block.
2. Changed to Alpha and pressed Submit once: iframe rendered the new view, attempts
   11, status Incorrect; the LMS log shows
   `POST /courses/<course>/xblock/<problem1>/handler/xmodule_handler/problem_check 200`
   with the LMS page as referer, and `edx.course.grade`/`completion` events for
   `problem1`.
3. Reload: the same answer, feedback and attempts came back from CAPA.
4. Resize: iframe height followed the child (531px at 1280px viewport → 608px at a
   360px viewport; 619px when an error alert was present), and a forged
   `problem-iframe:resize`/`submit` posted from the parent page itself (wrong source)
   was ignored: height stayed 531px and no new attempt was recorded.
5. Learning courseware page for the same unit: Learning → unit iframe → problem
   iframe, with the same view and state, so the mount is three levels deep there.
6. The child page carries no site header or footer (chromeless role), and the only
   LMS request for the action came from the LMS page, not from the child origin.

Not proved: any problem type beyond single select, Save/Show answer/Hints, reset,
production hosting or auth, per-site configuration, more than one block per unit,
or the CMS side of the story.

## Constraints found in this environment (2026-12-09)

- The LMS mounts the xblocks-core **main checkout**; a worktree cannot be switched in
  without touching that checkout. Container-local copy + `.pth` was used instead.
- The LMS and CMS keep separate active structure versions for the same course.
  Editing content from the CMS modulestore does not update what the LMS renders, and
  `delete_item` only reaches draft/published pairs, not published-only blocks.
- The Learning dev site needs a CORS/CSRF-trusted origin; `http://apps.local.openedx.io:1994`
  is in the dev allow-list and free (the MFE container owns 2000). It was served with
  `PORT=1994 PUBLIC_PATH=/ npx openedx dev` so the route is `/proto/problem`.
