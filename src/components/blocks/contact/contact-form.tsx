'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { IconCircleCheck, IconLoader2, IconSend2 } from '@tabler/icons-react';
import posthog from 'posthog-js';
import { sendMessage, type MessageField, type MessageState } from '@/lib/send-message';
import { SITE } from '@/data/site';

const INITIAL: MessageState = {
  status: 'idle',
  values: { name: '', email: '', message: '' },
  errors: {},
  id: 0,
};

const FIELDS: {
  name: MessageField;
  label: string;
  placeholder: string;
  type?: 'text' | 'email';
  autoComplete?: string;
}[] = [
  { name: 'name', label: 'Name', placeholder: 'Jane Cooper', type: 'text', autoComplete: 'name' },
  {
    name: 'email',
    label: 'Email',
    placeholder: 'jane@example.com',
    type: 'email',
    autoComplete: 'email',
  },
  {
    name: 'message',
    label: 'Message',
    placeholder: 'What are you building, and where could I help?',
  },
];

// Filled field on the card's page surface. The fill finds the field; the
// hairline keeps its edge on tinted themes; focus lifts it to the page
// color under the ring. Errors redden the edge, with the message as the
// second cue.
const fieldClass =
  'w-full rounded-[10px] border border-border bg-background-elevated px-3.5 text-body text-foreground transition-[border-color,background-color] duration-150 ease-out placeholder:text-foreground-ghost hover:border-border-strong focus-visible:bg-background focus-visible:outline-offset-1 aria-invalid:border-destructive';

// The message form on /contact. Errors come back from the server action and
// sit under their field; the first one takes focus. A sent message lays a
// short confirmation over the form in the same grid cell: the form turns
// invisible and inert but keeps its height, so the card doesn't jump.
export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendMessage, INITIAL);
  const [dismissedId, setDismissedId] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);

  const sent = state.status === 'sent' && state.id !== dismissedId;

  useEffect(() => {
    if (state.status === 'invalid') {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  useEffect(() => {
    if (sent) sentRef.current?.focus();
  }, [sent]);

  // Values come back from the action, so a failed send keeps what was typed.
  const values = state.status === 'sent' ? INITIAL.values : state.values;

  return (
    <div className="grid">
      <form
        ref={formRef}
        action={formAction}
        onSubmit={() => posthog.capture('contact_form_submission_started')}
        noValidate
        inert={sent}
        aria-label="Send me a message"
        className={`col-start-1 row-start-1 flex flex-col gap-4 ${sent ? 'invisible' : ''}`}
      >
        {FIELDS.map((field) => {
          const error = state.errors[field.name];
          const errorId = `${field.name}-error`;
          const shared = {
            id: field.name,
            name: field.name,
            placeholder: field.placeholder,
            defaultValue: values[field.name],
            required: true,
            'aria-invalid': error ? true : undefined,
            'aria-describedby': error ? errorId : undefined,
          };

          return (
            <div key={field.name} className="flex flex-col gap-1.5">
              <label
                htmlFor={field.name}
                className="text-body-sm font-medium text-foreground-muted"
              >
                {field.label}
              </label>
              {field.type ? (
                <input
                  {...shared}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  spellCheck={field.type === 'email' ? false : undefined}
                  className={`${fieldClass} h-11`}
                />
              ) : (
                <textarea {...shared} rows={5} className={`${fieldClass} resize-none py-2.5`} />
              )}
              {error && (
                <p id={errorId} className="text-caption text-destructive">
                  {error}
                </p>
              )}
            </div>
          );
        })}

        {/* Honeypot. Hidden from people and assistive tech; bots fill it in. */}
        <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
          <label htmlFor="company">Company</label>
          <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="flex flex-col pt-2">
          <button
            type="submit"
            aria-disabled={pending || undefined}
            onClick={(event) => {
              if (pending) event.preventDefault();
            }}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-brand text-body-sm font-medium text-brand-foreground transition-[background-color,scale] duration-150 ease-out hover:bg-brand-hover active:scale-[0.98] active:bg-brand-active aria-disabled:cursor-wait aria-disabled:active:scale-100"
          >
            {pending ? 'Sending' : 'Send message'}
            {pending ? (
              <IconLoader2 aria-hidden size={16} stroke={2} className="animate-spin" />
            ) : (
              <IconSend2 aria-hidden size={16} stroke={2} />
            )}
          </button>

          <p role="alert" className="text-caption text-destructive [&:not(:empty)]:mt-3">
            {state.status === 'failed' && !pending
              ? `Your message didn’t go through. Try again, or email me at ${SITE.email}.`
              : ''}
          </p>
        </div>
      </form>

      {sent && (
        <div className="fade-up col-start-1 row-start-1 flex flex-col items-center justify-center gap-3 text-center">
          <IconCircleCheck aria-hidden size={28} stroke={1.75} className="text-success" />
          <div className="flex flex-col gap-1">
            <h2
              ref={sentRef}
              tabIndex={-1}
              className="text-body font-medium text-foreground-strong outline-none"
            >
              Message sent
            </h2>
            <p className="text-body-md text-foreground-muted">
              Thanks, {state.values.name}. It&rsquo;s in my inbox now.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDismissedId(state.id)}
            className="mt-1 rounded-md px-1 text-body-sm font-medium text-foreground-muted transition-colors duration-150 ease-out hover:text-foreground-strong"
          >
            Send another message
          </button>
        </div>
      )}
    </div>
  );
}
