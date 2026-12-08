/**
 * PROTOTYPE ONLY (throwaway branch `prototype/problem-shared-renderer`).
 *
 * One React + Paragon renderer for one single-select CAPA problem shape, shared
 * byte-for-byte by two mounts:
 *
 *   1. the existing LMS unit iframe, through the existing xblocks-core ProblemBlock;
 *   2. the native frontend-base Learning unit content slot, no iframe.
 *
 * The question it answers: can one renderer, given only structured view data and
 * callbacks, behave the same in both mounts, with the theme coming from whichever
 * host mounts it?
 *
 * Rules this component deliberately keeps:
 * - it takes view data and `onSubmit`/`onReset` only: no transport, no URLs, no
 *   fetch, no runtime, no iframe or postMessage knowledge;
 * - it imports no Paragon theme CSS and sets no design tokens, so the host decides
 *   the theme (the Learning site for the native mount);
 * - it never derives correctness, feedback or attempts itself: everything it shows
 *   comes from the server-built view;
 * - only one input, radios, with the answer value carried in `view.input`;
 * - unsupported problems never reach it: the server declines to build a view.
 */
import { useEffect, useState } from 'react';
import {
  Alert, Button, Card, Form,
} from '@openedx/paragon';

const STATUS_ALERT = {
  correct: 'success',
  incorrect: 'danger',
  'partially-correct': 'warning',
  submitted: 'info',
};

const STATUS_TEXT = {
  correct: 'Correct',
  incorrect: 'Incorrect',
  'partially-correct': 'Partially correct',
  submitted: 'Submitted (correctness withheld)',
  unsubmitted: 'Not submitted yet',
};

const attemptsText = (attempts) => {
  if (!attempts || !attempts.used) {
    return 'No graded attempts yet.';
  }
  const plural = attempts.used === 1 ? 'attempt' : 'attempts';
  if (!attempts.allowed) {
    return `${attempts.used} graded ${plural} used (unlimited attempts allowed).`;
  }
  return `${attempts.used} of ${attempts.allowed} attempts used.`;
};

/**
 * Render one server-built problem view.
 *
 * @param {object} props
 * @param {object} props.view Structured view data from the server.
 * @param {string} [props.busy] `''`, `'check'` or `'reset'` while a request is in flight.
 * @param {string} [props.error] Transport-level error to show above the actions.
 * @param {(answer: Record<string, string>) => void} props.onSubmit Submit the selected answer.
 * @param {() => void} [props.onReset] Ask the host to reset the problem.
 */
export function ProblemRenderer({
  view, busy = '', error = '', onSubmit, onReset,
}) {
  const [selected, setSelected] = useState(view.input.value || '');

  // A new view arrived (after a check or a reset, or on reload): follow the answer
  // the server says is persisted for this learner.
  useEffect(() => {
    setSelected(view.input.value || '');
  }, [view.input.value, view.block_id]);

  const buttons = view.buttons || {};
  const alertVariant = STATUS_ALERT[view.status];
  const notificationMessage = view.notification && view.notification.message;
  const scoreText = view.score && view.score.earned !== null && view.score.possible
    ? `${view.score.earned} / ${view.score.possible}`
    : 'not shown';
  const inFlight = Boolean(busy);

  return (
    <div className="proto-problem" data-testid="proto-problem-renderer" data-problem-status={view.status || ''}>
      <Card>
        <Card.Body>
          <h3 className="h4 proto-problem-title">{view.title}</h3>
          {/* Authored rich content, derived server-side from CAPA; never widget HTML. */}
          <div className="proto-problem-prompt" dangerouslySetInnerHTML={{ __html: view.prompt_html }} />
          {(view.descriptions || []).map((description) => (
            <div
              key={description.id}
              className="proto-problem-description"
              dangerouslySetInnerHTML={{ __html: description.html }}
            />
          ))}
          <fieldset className="proto-problem-choices">
            <legend className="h6">{view.title}</legend>
            {(view.choices || []).map((choice) => (
              <div key={choice.id} data-testid="proto-problem-choice" data-choice-id={choice.id}>
                <Form.Check
                  type="radio"
                  id={`${view.problem_html_id}-${choice.id}`}
                  name={view.input.name}
                  value={choice.id}
                  checked={selected === choice.id}
                  disabled={!buttons.submit}
                  onChange={() => setSelected(choice.id)}
                  className="proto-problem-choice"
                  label={(
                    <span
                      className="proto-problem-choice-label"
                      dangerouslySetInnerHTML={{ __html: choice.label_html }}
                    />
                  )}
                />
              </div>
            ))}
          </fieldset>

          {error && (
            <Alert variant="danger" className="mt-3 proto-problem-error" data-testid="proto-problem-error">
              {error}
            </Alert>
          )}
          {alertVariant && (
            <Alert variant={alertVariant} className="mt-3 proto-problem-feedback" data-testid="proto-problem-feedback">
              <strong>{STATUS_TEXT[view.status]}</strong>
              {notificationMessage ? ` — ${notificationMessage}` : ''}
              {view.message ? <div>{view.message}</div> : null}
              {view.hint ? <div className="proto-problem-hint">{view.hint}</div> : null}
            </Alert>
          )}

          <div className="proto-problem-state mt-3" data-testid="proto-problem-state">
            <div data-testid="proto-problem-attempts">{attemptsText(view.attempts)}</div>
            <div>{view.grading_method ? `Grading method: ${view.grading_method}` : ''}</div>
            <div>{view.graded ? `Score: ${scoreText}` : 'Ungraded practice problem'}</div>
            {view.has_saved_answers ? <div>Saved answers are pending grading.</div> : null}
            {view.closed ? <div>This problem is closed.</div> : null}
          </div>

          <div className="proto-problem-actions mt-3">
            <Button
              variant="primary"
              onClick={() => onSubmit({ [view.input.name]: selected })}
              disabled={!buttons.submit || inFlight || !selected}
              data-testid="proto-problem-submit"
            >
              {busy === 'check' ? 'Submitting…' : buttons.submit_label}
            </Button>
            {buttons.reset && (
              <Button
                variant="tertiary"
                className="ml-2"
                onClick={() => onReset && onReset()}
                disabled={inFlight || !onReset}
                data-testid="proto-problem-reset"
              >
                {busy === 'reset' ? 'Resetting…' : 'Reset'}
              </Button>
            )}
          </div>
          {(buttons.save || buttons.show_answer) && (
            <p className="x-small text-gray-500 mt-3 proto-problem-gaps">
              Prototype gap: Save / Show answer / hints stay on the legacy renderer.
            </p>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}

export default ProblemRenderer;
