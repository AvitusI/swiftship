import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
}

export function Field({ label, hint, id, ...props }: FieldProps) {
  const fieldId = id ?? props.name
  return (
    <div>
      <label htmlFor={fieldId} className="label">
        {label}
      </label>
      <input id={fieldId} className="input" {...props} />
      {hint && <p className="mt-1 text-xs text-ink-400">{hint}</p>}
    </div>
  )
}

interface TextAreaFieldProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
}

export function TextAreaField({ label, id, ...props }: TextAreaFieldProps) {
  const fieldId = id ?? props.name
  return (
    <div>
      <label htmlFor={fieldId} className="label">
        {label}
      </label>
      <textarea id={fieldId} className="input min-h-24 resize-y" {...props} />
    </div>
  )
}
