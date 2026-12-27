import { useEffect } from 'react';
import { Link, Route, Switch, useLocation } from 'wouter';
import { CardsIcon, ChartIcon, ListIcon, UserIcon } from './icons.jsx';
import { useStore } from './store.jsx';
import Account from './pages/Account.jsx';
import Auth from './pages/Auth.jsx';
import Home from './pages/Home.jsx';
import Library from './pages/Library.jsx';
import Progress from './pages/Progress.jsx';
import Study from './pages/Study.jsx';

const TITLES = { '/': 'Off by One: flash cards for LeetCode', '/study': 'Practice', '/cards': 'Cards', '/progress': 'Progress', '/account': 'Account', '/login': 'Log in', '/signup': 'Create an account' };

export default function App() {
  const { ready, unsaved } = useStore();
  const [path] = useLocation();
  const studying = path === '/study';

  useEffect(() => {
    window.scrollTo(0, 0);
    const title = TITLES[path] ?? 'Not found';
    document.title = path === '/' ? title : `${title} · Off by One`;
  }, [path]);

  if (!ready) {
    return <main className="center-note"><p role="status">Dealing the cards…</p></main>;
  }

  return (
    <>
      {!studying && <Nav path={path} />}
      {!studying && unsaved > 0 && (
        <p className="unsaved" role="status">
          {unsaved === 1 ? '1 answer is' : `${unsaved} answers are`} saved on this device only. We’ll add {unsaved === 1 ? 'it' : 'them'} to your account when the server can be reached.
        </p>
      )}
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/study" component={Study} />
        <Route path="/cards" component={Library} />
        <Route path="/progress" component={Progress} />
        <Route path="/account" component={Account} />
        <Route path="/login"><Auth key="login" mode="login" /></Route>
        <Route path="/signup"><Auth key="signup" mode="signup" /></Route>
        <Route>
          <main className="center-note">
            <h1>There’s no page here</h1>
            <Link className="btn primary" href="/">Go to practice</Link>
          </main>
        </Route>
      </Switch>
      {!studying && <footer className="footer">Off by One is an independent study tool, not affiliated with LeetCode. Code is in Python.</footer>}
    </>
  );
}

function Nav({ path }) {
  const { user } = useStore();
  const links = [
    ['/', 'Practice', CardsIcon],
    ['/cards', 'Cards', ListIcon],
    ['/progress', 'Progress', ChartIcon],
    user ? ['/account', 'Account', UserIcon] : ['/login', 'Log in', UserIcon],
  ];
  return (
    <header className="topbar">
      <Link href="/" className="brand"><img src="/icon.svg" alt="" width="30" height="30" />Off by One</Link>
      <nav className="nav" aria-label="Main">
        {links.map(([href, label, Icon]) => (
          <Link key={href} href={href} aria-current={path === href || (href === '/login' && path === '/signup') ? 'page' : undefined}>
            <Icon />{label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
