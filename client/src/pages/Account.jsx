import { useState } from 'react';
import { Redirect } from 'wouter';
import { Field, Form } from '../Form.jsx';
import { api, useStore } from '../store.jsx';

export default function Account() {
  const { user, logout, deleteAccount } = useStore();
  const [changed, setChanged] = useState(false);
  const [error, setError] = useState('');
  if (!user) return <Redirect to="/login" replace />;

  return (
    <main className="page form-page">
      <h1>{user.name}</h1>
      <p className="lede">{user.email}</p>
      <button type="button" className="btn large" onClick={() => logout().catch((e) => setError(e.message))}>Log out</button>
      {error && <p className="error" role="alert">{error}</p>}

      <h2>Change password</h2>
      <Form
        submit="Change password"
        onSubmit={async (fields) => {
          setChanged(false);
          await api('POST', '/password', fields);
          setChanged(true);
        }}
      >
        {(errorFor) => (
          <>
            <Field label="Current password" name="current" type="password" autoComplete="current-password" error={errorFor('current')} />
            <Field label="New password" name="next" type="password" autoComplete="new-password" minLength={8} hint="At least 8 characters." error={errorFor('next')} />
          </>
        )}
      </Form>
      <p className="success" role="status">{changed && 'Password changed. Other devices have been logged out.'}</p>

      <details className="danger-zone">
        <summary>Delete account</summary>
        <p>This erases your account and all your progress. It can’t be undone.</p>
        <Form submit="Delete my account" danger onSubmit={({ password }) => deleteAccount(password)}>
          {(errorFor) => <Field label="Password" name="password" type="password" autoComplete="current-password" error={errorFor('password')} />}
        </Form>
      </details>
    </main>
  );
}
