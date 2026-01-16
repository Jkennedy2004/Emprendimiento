// Utilidades de autenticación para Admin (solo cliente)

const ADMIN_USERNAME = process.env.REACT_APP_ADMIN_USERNAME || '';
const ADMIN_PASSWORD = process.env.REACT_APP_ADMIN_PASSWORD || '';
// El PIN administrativo fue removido: autenticación por usuario/clave solamente

const SESSION_MINUTES = parseInt(process.env.REACT_APP_ADMIN_SESSION_MINUTES || '60', 10); // 60 min por defecto
const MAX_ATTEMPTS = parseInt(process.env.REACT_APP_MAX_LOGIN_ATTEMPTS || '5', 10); // 5 intentos
const LOCK_MINUTES = parseInt(process.env.REACT_APP_LOGIN_LOCK_MINUTES || '15', 10); // 15 min bloqueo

const AUTH_KEY = 'admin_auth';
const AUTH_EXP = 'admin_auth_exp';
const AUTH_LAST = 'admin_auth_last';
const AUTH_LOCK = 'admin_auth_lock'; // { count: number, until: timestamp }

// Helpers de lockout
const now = () => Date.now();

const getLockInfo = () => {
  try {
    const raw = localStorage.getItem(AUTH_LOCK);
    return raw ? JSON.parse(raw) : { count: 0, until: 0 };
  } catch {
    return { count: 0, until: 0 };
  }
};

const setLockInfo = (info) => {
  try {
    localStorage.setItem(AUTH_LOCK, JSON.stringify(info));
  } catch {}
};

const resetLockInfo = () => setLockInfo({ count: 0, until: 0 });

export const isLoginLocked = () => {
  const { until } = getLockInfo();
  return until && until > now();
};

export const getLoginLockRemainingMinutes = () => {
  const { until } = getLockInfo();
  if (!until) return 0;
  const ms = until - now();
  return ms > 0 ? Math.ceil(ms / 60000) : 0;
};

const recordFailedAttempt = () => {
  const info = getLockInfo();
  const nextCount = (info.count || 0) + 1;
  if (nextCount >= MAX_ATTEMPTS) {
    setLockInfo({ count: 0, until: now() + LOCK_MINUTES * 60000 });
  } else {
    setLockInfo({ count: nextCount, until: 0 });
  }
};

// Sesión
export const isAdminAuthenticated = () => {
  try {
    const authed = localStorage.getItem(AUTH_KEY) === 'true';
    if (!authed) return false;
    const exp = parseInt(localStorage.getItem(AUTH_EXP) || '0', 10);
    if (!exp || exp <= now()) {
      // expiró
      logoutAdmin();
      return false;
    }
    return true;
  } catch {
    return false;
  }
};

export const setAdminAuthenticated = (value) => {
  try {
    if (value) {
      localStorage.setItem(AUTH_KEY, 'true');
      const expiry = now() + SESSION_MINUTES * 60000;
      localStorage.setItem(AUTH_EXP, String(expiry));
      localStorage.setItem(AUTH_LAST, String(now()));
    } else {
      localStorage.removeItem(AUTH_KEY);
      localStorage.removeItem(AUTH_EXP);
      localStorage.removeItem(AUTH_LAST);
    }
  } catch {}
};

export const refreshAdminSession = () => {
  // Si está autenticado, extiende vencimiento (ventana deslizante) y marca actividad
  if (!isAdminAuthenticated()) return;
  try {
    const newExpiry = now() + SESSION_MINUTES * 60000;
    localStorage.setItem(AUTH_EXP, String(newExpiry));
    localStorage.setItem(AUTH_LAST, String(now()));
  } catch {}
};

export const logoutAdmin = () => {
  setAdminAuthenticated(false);
};

export const verifyAdminLogin = (username, password) => {
  // Nota: validación en cliente. Para seguridad real, usar backend.
  if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
    return { success: false, error: 'Credenciales no configuradas. Define REACT_APP_ADMIN_USERNAME y REACT_APP_ADMIN_PASSWORD en tu .env.' };
  }

  if (isLoginLocked()) {
    return { success: false, error: `Demasiados intentos. Intenta en ${getLoginLockRemainingMinutes()} min.` };
  }

  if (username !== ADMIN_USERNAME || password !== ADMIN_PASSWORD) {
    recordFailedAttempt();
    return { success: false, error: 'Usuario o contraseña incorrectos.' };
  }

  // Éxito
  resetLockInfo();
  setAdminAuthenticated(true);
  return { success: true };
};

const AUTH_EXPORTS = {
  isAdminAuthenticated,
  setAdminAuthenticated,
  refreshAdminSession,
  logoutAdmin,
  verifyAdminLogin,
  isLoginLocked,
  getLoginLockRemainingMinutes,
};

export default AUTH_EXPORTS;
