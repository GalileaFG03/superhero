import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterForm = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError('');
  };

  const validate = () => {
    if (!form.username.trim()) return 'Username is required.';
    if (form.username.trim().length < 3) return 'Username must be at least 3 characters.';
    if (!form.email.trim()) return 'Email is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Enter a valid email.';
    if (!form.password) return 'Password is required.';
    if (form.password.length < 6) return 'Password must be at least 6 characters.';
    if (form.password !== form.confirm) return 'Passwords do not match.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) { setError(validationError); return; }

    setLoading(true);
    try {
      register({ username: form.username.trim(), email: form.email.trim(), password: form.password });
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="username" className="block text-sm font-medium text-secondary mb-1">
          Username
        </label>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          value={form.username}
          onChange={handleChange}
          placeholder="HeroFan123"
          className="w-full bg-secondary border border-theme rounded-xl px-4 py-2.5 text-primary placeholder:text-secondary text-sm outline-none focus:border-accent transition-colors"
        />
      </div>

      <div>
        <label htmlFor="reg-email" className="block text-sm font-medium text-secondary mb-1">
          Email
        </label>
        <input
          id="reg-email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className="w-full bg-secondary border border-theme rounded-xl px-4 py-2.5 text-primary placeholder:text-secondary text-sm outline-none focus:border-accent transition-colors"
        />
      </div>

      <div>
        <label htmlFor="reg-password" className="block text-sm font-medium text-secondary mb-1">
          Password
        </label>
        <div className="relative">
          <input
            id="reg-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            placeholder="Min. 6 characters"
            className="w-full bg-secondary border border-theme rounded-xl px-4 py-2.5 text-primary placeholder:text-secondary text-sm outline-none focus:border-accent transition-colors pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="confirm" className="block text-sm font-medium text-secondary mb-1">
          Confirm Password
        </label>
        <input
          id="confirm"
          name="confirm"
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          value={form.confirm}
          onChange={handleChange}
          placeholder="Repeat password"
          className="w-full bg-secondary border border-theme rounded-xl px-4 py-2.5 text-primary placeholder:text-secondary text-sm outline-none focus:border-accent transition-colors"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-accent hover-accent text-white font-semibold py-2.5 rounded-xl transition-colors disabled:opacity-60"
      >
        {loading ? 'Creating account…' : 'Create Account'}
      </button>

      <p className="text-center text-sm text-secondary">
        Already have an account?{' '}
        <Link to="/login" className="text-accent hover:underline font-medium">
          Sign In
        </Link>
      </p>
    </form>
  );
};

export default RegisterForm;
