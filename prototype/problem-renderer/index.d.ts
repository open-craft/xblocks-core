/**
 * PROTOTYPE ONLY. Types for the shared renderer's view data and props.
 * The view is exactly what the server-side prototype builder produces; nothing
 * here is transport, runtime or iframe specific.
 */
import type { ReactElement } from 'react';

export interface ProblemChoice {
  id: string;
  label_html: string;
  selected: boolean;
}

export interface ProblemAttempts {
  used: number;
  allowed: number | null;
}

export interface ProblemButtons {
  submit: boolean;
  submit_label: string;
  reset: boolean;
  save: boolean;
  show_answer: boolean;
}

export interface ProblemNotification {
  type: string;
  message: string;
}

export interface ProblemView {
  schema: string;
  block_id: string;
  problem_html_id: string;
  title: string;
  prompt_html: string;
  descriptions: Array<{ id: string; html: string }>;
  input: { id: string; name: string; type: 'radio'; value: string };
  choices: ProblemChoice[];
  status: 'correct' | 'incorrect' | 'partially-correct' | 'submitted' | 'unsubmitted';
  message: string;
  hint: string;
  notification: ProblemNotification;
  attempts: ProblemAttempts;
  grading_method: string | null;
  score: { earned: number | null; possible: number | null };
  graded: boolean;
  has_saved_answers: boolean;
  closed: boolean;
  buttons: ProblemButtons;
  /** Only the LMS iframe adapter reads this; the renderer ignores it. */
  ajax_url?: string;
}

export type ProblemBusy = '' | 'check' | 'reset';

export interface ProblemRendererProps {
  view: ProblemView;
  busy?: ProblemBusy;
  error?: string;
  onSubmit: (answer: Record<string, string>) => void;
  onReset?: () => void;
}

export function ProblemRenderer(props: ProblemRendererProps): ReactElement;

export default ProblemRenderer;
