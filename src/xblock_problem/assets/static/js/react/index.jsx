/**
 * PROTOTYPE ONLY (throwaway branch `prototype/problem-shared-renderer`).
 *
 * LMS unit-iframe adapter. It mounts the shared, transport-free
 * `@opencraft/proto-problem-renderer` inside the existing LMS unit iframe and is
 * the only place that knows about the transport here:
 *
 * - the action URL comes from the server-built view (`ajax_url`, the existing
 *   `xmodule_handler` route);
 * - the CSRF token comes from the `csrftoken` cookie, exactly as the legacy
 *   renderer's same-origin AJAX does;
 * - every request opts in with `react_view=1`, so unsupported blocks and every
 *   other request keep the legacy payload unchanged.
 *
 * It shows no feedback, correctness or attempts of its own: it renders whatever
 * view the server returns, the same view the native Learning adapter renders.
 */
import { useCallback, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ProblemRenderer } from '@opencraft/proto-problem-renderer';
import '@opencraft/proto-problem-renderer/dist/problem-renderer.css';
import '@openedx/paragon/dist/light.css';
import '@openedx/paragon/dist/core.css';

const KNOWN_SUCCESS = ['correct', 'incorrect', 'submitted', 'partially-correct'];

const readCsrfToken = () => {
  const match = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : '';
};

function LmsProblemAdapter({ initialView }) {
  const [view, setView] = useState(initialView);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  const post = useCallback(async (dispatch, fields, busyLabel) => {
    setBusy(busyLabel);
    setError('');
    try {
      // Dispatch is the handler URL suffix, exactly like the legacy renderer's
      // `${ajax_url}/${dispatch}` calls (xmodule_handler(suffix, POST)).
      const body = new URLSearchParams({ react_view: '1', ...fields });
      const response = await fetch(`${view.ajax_url}/${dispatch}`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'X-CSRFToken': readCsrfToken(),
        },
        body: body.toString(),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (data.react_view) {
        setView(data.react_view);
      }
      if (typeof data.success === 'string' && !KNOWN_SUCCESS.includes(data.success)) {
        setError(data.success);
      } else if (data.success === false) {
        setError(data.msg || 'CAPA rejected the action.');
      }
    } catch (requestError) {
      setError(`Request failed: ${requestError.message}`);
    } finally {
      setBusy('');
    }
  }, [view.ajax_url]);

  const onSubmit = useCallback((answer) => post('problem_check', answer, 'check'), [post]);
  const onReset = useCallback(() => post('problem_reset', {}, 'reset'), [post]);

  return (
    <ProblemRenderer
      view={view}
      busy={busy}
      error={error}
      onSubmit={onSubmit}
      onReset={onReset}
    />
  );
}

function renderProblemReact(runtime, element, initArgs) {
  const mountPoint = element.querySelector('.xblock-problem-react');
  if (!mountPoint) {
    return;
  }
  createRoot(mountPoint).render(<LmsProblemAdapter initialView={initArgs} />);
}

window.ProblemReactRenderer = renderProblemReact;
