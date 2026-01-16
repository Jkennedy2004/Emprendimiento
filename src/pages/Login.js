import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { verifyAdminLogin, isAdminAuthenticated, setAdminAuthenticated, isLoginLocked, getLoginLockRemainingMinutes } from '../utils/auth';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const from = (location.state && location.state.from) || '/admin';

  useEffect(() => {
    if (isAdminAuthenticated()) {
      navigate('/admin', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (isLoginLocked()) {
      setError(`Demasiados intentos. Intenta en ${getLoginLockRemainingMinutes()} min.`);
      return;
    }
  const result = verifyAdminLogin(username, password);
    if (result.success) {
      setAdminAuthenticated(true);
      navigate(from, { replace: true });
    } else {
      setError(result.error || 'Error de autenticación');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Acceso Administrador</h1>
        <p>Ingresa tus credenciales</p>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Usuario</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div className="form-group">
            <label>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </div>
          {/* PIN removed — login only uses usuario y contraseña */}
          {error && <div className="login-error">{error}</div>}
          <div className="form-actions">
            <button type="submit" className="btn-primary">Entrar</button>
          </div>
          <div className="login-hint">
            <small>Configura REACT_APP_ADMIN_USERNAME y REACT_APP_ADMIN_PASSWORD en tu .env</small>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
