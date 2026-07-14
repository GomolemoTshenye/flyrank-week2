"use client";

import { useActionState } from "react";
import { updateProfile, type SettingsFormState } from "./actions";
import { SubmitButton } from "./submit-button";

const initialState: SettingsFormState = {
  success: false,
  message: "",
  errors: {},
};

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      ) : null}
    </div>
  );
}

const inputClassName =
  "rounded-md border border-black/[.08] bg-white px-3 py-2 text-sm text-black outline-none focus:border-black/40 dark:border-white/[.145] dark:bg-black dark:text-zinc-50 dark:focus:border-white/40";

export function SettingsForm() {
  const [state, formAction] = useActionState(updateProfile, initialState);

  return (
    <form action={formAction} className="flex w-full max-w-md flex-col gap-5">
      <Field id="name" label="Full name" error={state.errors.name}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          className={inputClassName}
          required
        />
      </Field>

      <Field id="email" label="Email" error={state.errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className={inputClassName}
          required
        />
      </Field>

      <Field id="username" label="Username" error={state.errors.username}>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          className={inputClassName}
          required
        />
      </Field>

      <Field id="bio" label="Bio" error={state.errors.bio}>
        <textarea
          id="bio"
          name="bio"
          rows={4}
          maxLength={280}
          className={inputClassName}
        />
      </Field>

      <div className="flex items-center gap-3">
        <SubmitButton />
        {state.message ? (
          <p
            aria-live="polite"
            className={
              state.success
                ? "text-sm text-green-600 dark:text-green-400"
                : "text-sm text-red-600 dark:text-red-400"
            }
          >
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
