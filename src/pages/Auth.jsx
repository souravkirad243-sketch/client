import { Link } from 'react-router-dom';

export default function Auth({ mode = 'login' }) {
  const isSignup = mode === 'signup';

  return (
    <section className="page container auth-page">
      <form className="glass-panel auth-card">
        <p className="label-caps">{isSignup ? 'Create Account' : 'Welcome Back'}</p>
        <h1>{isSignup ? 'Join Aura Resin' : 'Login / Signup'}</h1>
        {isSignup && (
          <label>
            Name
            <input required />
          </label>
        )}
        <label>
          Email
          <input required type="email" />
        </label>
        <label>
          Password
          <input required type="password" />
        </label>
        <button className="button button-dark full" type="submit">
          {isSignup ? 'Create Account' : 'Login'}
        </button>
        <p>
          {isSignup ? 'Already have an account?' : 'New to Aura Resin?'}{' '}
          <Link to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Login' : 'Create one'}</Link>
        </p>
      </form>
    </section>
  );
}
