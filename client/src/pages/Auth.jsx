import { Link, useLocation } from 'wouter';
import { Field, Form } from '../Form.jsx';
import { useStore } from '../store.jsx';

export default function Auth({ mode }) {
  const { signup, login, progress } = useStore();
  const [, go] = useLocation();
  const joining = mode === 'signup';
  const hasProgress = Object.keys(progress.cards).length > 0;

  return (
    <main className="page form-page">
      <h1>{joining ? 'Create an account' : 'Log in'}</h1>
      <p className="lede">
        {hasProgress ? 'The cards you’ve already answered here will be added to your account.' : 'Keep your progress on every device.'}
      </p>
      <Form
        submit={joining ? 'Create account' : 'Log in'}
        onSubmit={async (fields) => {
          await (joining ? signup : login)(fields);
          go('/');
        }}
      >
        {(errorFor) => (
          <>
            {joining && <Field label="Name" name="name" autoComplete="name" maxLength={40} error={errorFor('name')} />}
            <Field label="Email" name="email" type="email" autoComplete="email" error={errorFor('email')} />
            <Field
              label="Password" name="password" type="password"
              autoComplete={joining ? 'new-password' : 'current-password'}
              minLength={joining ? 8 : undefined}
              hint={joining ? 'At least 8 characters.' : undefined}
              error={errorFor('password')}
            />
          </>
        )}
      </Form>
      <p className="swap">
        {joining ? <>Already have an account? <Link href="/login">Log in</Link></> : <>New here? <Link href="/signup">Create an account</Link></>}
      </p>
    </main>
  );
}
