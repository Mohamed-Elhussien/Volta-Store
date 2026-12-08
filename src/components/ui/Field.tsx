import type { ChangeEventHandler, InputHTMLAttributes } from "react";

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  multiline?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
}

/** Label + input + error message, wired together for screen readers. */
export default function Field({ name, label, error, hint, multiline, onChange, ...rest }: FieldProps) {
  const id = `field-${name}`;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  const className = `input ${error ? "border-flare bg-white ring-1 ring-flare" : ""}`;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={3}
          className={className}
          placeholder={rest.placeholder}
          autoComplete={rest.autoComplete}
          defaultValue={rest.defaultValue}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        />
      ) : (
        <input
          id={id}
          name={name}
          className={className}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          {...rest}
        />
      )}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-flare">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-steel">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
