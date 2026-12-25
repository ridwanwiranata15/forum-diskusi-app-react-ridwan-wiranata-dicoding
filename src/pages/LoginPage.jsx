import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';
import { asyncSetAuthUser } from '../states/authUser/action';

function LoginPage() {
  const dispatch = useDispatch();
  const authUser = useSelector((state) => state.authUser);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (authUser) {
    return <Navigate to="/" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    dispatch(asyncSetAuthUser({ email, password }));
  }

  return (
    <section className="auth-container">
      <div className="auth-card">
        <h1>Masuk</h1>
        <p className="subtitle">Selamat datang kembali! Silakan masuk ke akunmu.</p>

        <form onSubmit={handleSubmit} className="app-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="nama@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn-primary btn-full">
            Masuk
          </button>
        </form>

        <p className="auth-footer">
          Belum punya akun? <Link to="/register">Daftar sekarang</Link>
        </p>
      </div>
    </section>
  );
}

export default LoginPage;