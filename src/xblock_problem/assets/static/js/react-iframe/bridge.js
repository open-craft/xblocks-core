/**
 * PROTOTYPE ONLY (throwaway branch `prototype/problem-nested-iframe`).
 *
 * The LMS-side half of the nested-iframe problem mount. It runs on the block's own
 * page (the LMS unit page) and is the only place that knows a transport.
 *
 * What it is:
 * - one bridge per block, created from this fragment's init args, bound to the one
 *   `<iframe>` this fragment rendered. It is not a bus, has no registry and no
 *   other block can reach it;
 * - a same-origin client for the existing `xmodule_handler` route: the session
 *   cookie, the `csrftoken` cookie and `react_view=1` all work exactly as they do
 *   for the legacy renderer, so no endpoint, CORS grant or credential is added;
 * - the only sender of the CSRF-protected requests on behalf of the child page.
 *
 * What it deliberately is not:
 * - it never accepts a message from another window or another origin: both
 *   `event.source === iframe.contentWindow` and `event.origin === childOrigin`
 *   must hold, and `childOrigin` comes from the server's configured child URL;
 * - it never posts with `targetOrigin: '*'`;
 * - it never renders, grades or guesses state: the view it forwards is the server's
 *   own view, built by the same builder the legacy action path falls back to.
 */
const MESSAGE_PREFIX = 'problem-iframe:';
const MESSAGE_READY = `${MESSAGE_PREFIX}ready`;
const MESSAGE_VIEW = `${MESSAGE_PREFIX}view`;
const MESSAGE_ERROR = `${MESSAGE_PREFIX}error`;
const MESSAGE_RESIZE = `${MESSAGE_PREFIX}resize`;
const MESSAGE_SUBMIT = `${MESSAGE_PREFIX}submit`;
const MESSAGE_RESET = `${MESSAGE_PREFIX}reset`;

const KNOWN_SUCCESS = ['correct', 'incorrect', 'submitted', 'partially-correct'];
const MAX_HEIGHT = 5000;

const readCsrfToken = () => {
  const match = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : '';
};

const answerFields = (answer) => {
  const fields = new URLSearchParams();
  if (!answer || typeof answer !== 'object') {
    return fields;
  }
  Object.entries(answer).forEach(([key, value]) => {
    // `react_view` is ours to set; the child can never override it.
    if (key === 'react_view' || typeof value !== 'string') {
      return;
    }
    fields.append(key, value);
  });
  return fields;
};

const clampHeight = (height) => {
  const value = Number(height);
  if (!Number.isFinite(value) || value <= 0) {
    return null;
  }
  return Math.min(Math.ceil(value), MAX_HEIGHT);
};

function initProblemIframeBridge(runtime, element, initArgs) {
  const iframe = element.querySelector('iframe.xblock-problem-iframe-frame');
  if (!iframe) {
    return;
  }
  const childOrigin = initArgs.childOrigin;
  const blockId = initArgs.blockId;
  let view = initArgs.view;
  let inFlight = false;

  const send = (message) => {
    const target = iframe.contentWindow;
    if (!target) {
      return;
    }
    target.postMessage({ ...message, blockId }, childOrigin);
  };

  const sendView = () => {
    // `ajax_url` stays on this side: the child page has no LMS credentials.
    const { ajax_url: ajaxUrl, ...childView } = view; // eslint-disable-line camelcase
    send({ type: MESSAGE_VIEW, view: childView });
  };

  const post = async (dispatch, fields) => {
    const body = new URLSearchParams({ react_view: '1' });
    fields.forEach((value, key) => body.append(key, value));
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
    return response.json();
  };

  const runAction = async (dispatch, fields) => {
    if (inFlight) {
      return;
    }
    inFlight = true;
    try {
      const payload = await post(dispatch, fields);
      if (payload.react_view) {
        view = { ...payload.react_view, ajax_url: view.ajax_url }; // eslint-disable-line camelcase
      }
      if (typeof payload.success === 'string' && !KNOWN_SUCCESS.includes(payload.success)) {
        send({ type: MESSAGE_ERROR, message: payload.success });
      } else if (payload.success === false) {
        send({ type: MESSAGE_ERROR, message: payload.msg || 'CAPA rejected the action.' });
      } else {
        sendView();
      }
    } catch (error) {
      send({ type: MESSAGE_ERROR, message: `Request failed: ${error.message}` });
    } finally {
      inFlight = false;
    }
  };

  window.addEventListener('message', (event) => {
    if (event.source !== iframe.contentWindow || event.origin !== childOrigin) {
      return;
    }
    const data = event.data;
    if (!data || typeof data !== 'object' || typeof data.type !== 'string') {
      return;
    }
    switch (data.type) {
      case MESSAGE_READY:
        sendView();
        break;
      case MESSAGE_RESIZE: {
        const height = clampHeight(data.height);
        if (height !== null) {
          iframe.style.height = `${height}px`;
        }
        break;
      }
      case MESSAGE_SUBMIT:
        runAction('problem_check', answerFields(data.answer));
        break;
      case MESSAGE_RESET:
        runAction('problem_reset', answerFields({}));
        break;
      default:
        break;
    }
  });
}

window.ProblemIframeBridge = initProblemIframeBridge;
