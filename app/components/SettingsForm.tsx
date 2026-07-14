"use client";

import { useId, useState } from "react";

export type NotificationFrequency = "Daily" | "Weekly" | "Never";

export type Settings = {
  displayName: string;
  email: string;
  notificationFrequency: NotificationFrequency;
  bio: string;
};

type Errors = Partial<Record<keyof Settings, string>>;
type Touched = Partial<Record<keyof Settings, boolean>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialValues: Settings = {
  displayName: "",
  email: "",
  notificationFrequency: "Daily",
  bio: "",
};

function validate(values: Settings): Errors {
  const errors: Errors = {};

  if (!values.displayName.trim()) {
    errors.displayName = "Display name is required";
  } else if (values.displayName.length < 2) {
    errors.displayName = "Must be at least 2 characters";
  } else if (values.displayName.length > 50) {
    errors.displayName = "Must be 50 characters or fewer";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = "Please enter a valid email address";
  }

  if (values.bio.length > 200) {
    errors.bio = "Must be 200 characters or fewer";
  }

  return errors;
}

export default function SettingsForm() {
  const [values, setValues] = useState<Settings>(initialValues);
  const [touched, setTouched] = useState<Touched>({});
  const [submitted, setSubmitted] = useState(false);

  const formId = useId();
  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  function fieldId(field: keyof Settings) {
    return `${formId}-${field}`;
  }

  function errorId(field: keyof Settings) {
    return `${fieldId(field)}-error`;
  }

  function updateField<K extends keyof Settings>(field: K, value: Settings[K]) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setSubmitted(false);
  }

  function markTouched(field: keyof Settings) {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValid) {
      setTouched({
        displayName: true,
        email: true,
        notificationFrequency: true,
        bio: true,
      });
      return;
    }

    console.log(values);
    setSubmitted(true);
  }

  const inputClasses =
    "w-full rounded-md border border-black/[.08] bg-white px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-black/20 dark:border-white/[.145] dark:bg-black dark:text-zinc-50 dark:focus:ring-white/20";
  const labelClasses = "text-sm font-medium text-black dark:text-zinc-50";
  const errorClasses = "text-sm text-red-600 dark:text-red-400";
  const helperClasses = "text-sm text-zinc-600 dark:text-zinc-400";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex w-full max-w-md flex-col gap-6"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor={fieldId("displayName")} className={labelClasses}>
          Display name
        </label>
        <input
          id={fieldId("displayName")}
          type="text"
          value={values.displayName}
          onChange={(e) => updateField("displayName", e.target.value)}
          onBlur={() => markTouched("displayName")}
          aria-invalid={touched.displayName && !!errors.displayName}
          aria-describedby={
            touched.displayName && errors.displayName
              ? errorId("displayName")
              : undefined
          }
          className={inputClasses}
        />
        {touched.displayName && errors.displayName && (
          <p id={errorId("displayName")} className={errorClasses}>
            {errors.displayName}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={fieldId("email")} className={labelClasses}>
          Email
        </label>
        <input
          id={fieldId("email")}
          type="email"
          value={values.email}
          onChange={(e) => updateField("email", e.target.value)}
          onBlur={() => markTouched("email")}
          aria-invalid={touched.email && !!errors.email}
          aria-describedby={
            touched.email && errors.email ? errorId("email") : undefined
          }
          className={inputClasses}
        />
        {touched.email && errors.email && (
          <p id={errorId("email")} className={errorClasses}>
            {errors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label
          htmlFor={fieldId("notificationFrequency")}
          className={labelClasses}
        >
          Notification frequency
        </label>
        <select
          id={fieldId("notificationFrequency")}
          value={values.notificationFrequency}
          onChange={(e) =>
            updateField(
              "notificationFrequency",
              e.target.value as NotificationFrequency,
            )
          }
          onBlur={() => markTouched("notificationFrequency")}
          className={inputClasses}
        >
          <option value="Daily">Daily</option>
          <option value="Weekly">Weekly</option>
          <option value="Never">Never</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={fieldId("bio")} className={labelClasses}>
          Bio
        </label>
        <textarea
          id={fieldId("bio")}
          value={values.bio}
          onChange={(e) => updateField("bio", e.target.value)}
          onBlur={() => markTouched("bio")}
          rows={4}
          aria-invalid={touched.bio && !!errors.bio}
          aria-describedby={
            touched.bio && errors.bio ? errorId("bio") : undefined
          }
          className={inputClasses}
        />
        {touched.bio && errors.bio ? (
          <p id={errorId("bio")} className={errorClasses}>
            {errors.bio}
          </p>
        ) : (
          <p className={helperClasses}>{values.bio.length}/200</p>
        )}
      </div>

      <button
        type="submit"
        disabled={!isValid}
        className="flex h-12 w-full items-center justify-center rounded-full bg-foreground px-5 font-medium text-background transition-colors hover:bg-[#383838] disabled:cursor-not-allowed disabled:opacity-50 dark:hover:bg-[#ccc]"
      >
        Save
      </button>

      <p aria-live="polite" className={helperClasses}>
        {submitted ? "Settings saved" : ""}
      </p>
    </form>
  );
}
