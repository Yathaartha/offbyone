import { useId, useState } from 'react';

export function Field({ label, hint, error, ...input }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} required aria-invalid={Boolean(error)} aria-describedby={error || hint ? `${id}-note` : undefined} {...input} />
      {(error || hint) && <p id={`${id}-note`} className={error ? 'error' : 'hint'}>{error || hint}</p>}
    </div>
  );
}

/** children receives an errorFor(fieldName) function. */
export function Form({ submit, onSubmit, danger, children }) {
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  async function handle(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setError(null);
    try {
      await onSubmit(Object.fromEntries(new FormData(form)));
      form.reset();
    } catch (err) {
      setError(err);
      if (err.field) form.elements[err.field]?.focus();
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="form" onSubmit={handle}>
      {children((name) => (error?.field === name ? error.message : undefined))}
      {error && !error.field && <p className="error" role="alert">{error.message}</p>}
      <button className={`btn large ${danger ? 'danger' : 'primary'}`} disabled={busy}>{busy ? 'One moment…' : submit}</button>
    </form>
  );
}
