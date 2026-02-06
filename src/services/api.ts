import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL ?? '/api';

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('persist:root');
  if (token) {
    try {
      const parsed = JSON.parse(token);
      const auth = parsed?.auth ? JSON.parse(parsed.auth) : null;
      if (auth?.token) {
        config.headers.Authorization = `Bearer ${auth.token}`;
      }
    } catch {
      // ignore
    }
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('persist:root');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth API (mock responses for boilerplate — replace with real backend)
export const authApi = {
  async login(email: string, password: string) {
    // Replace with: const { data } = await api.post('/auth/login', { email, password });
    await new Promise((r) => setTimeout(r, 600));
    if (!email || !password) throw new Error('Email and password required');
    return {
      user: { id: '1', email, name: email.split('@')[0] },
      token: 'mock-jwt-token-' + Date.now(),
    };
  },

  async register(email: string, password: string, name?: string) {
    // Replace with: const { data } = await api.post('/auth/register', { email, password, name });
    await new Promise((r) => setTimeout(r, 600));
    if (!email || !password) throw new Error('Email and password required');
    return {
      user: { id: '1', email, name: name ?? email.split('@')[0] },
      token: 'mock-jwt-token-' + Date.now(),
    };
  },

  async getCurrentUser() {
    try {
      const { data } = await api.get<{ id: string; email: string; name?: string }>('/auth/me');
      return data;
    } catch {
      // Boilerplate: no backend — use persisted user so auth still works
      const raw = localStorage.getItem('persist:root');
      const auth = raw ? JSON.parse(JSON.parse(raw).auth ?? '{}') : {};
      return (auth.user as { id: string; email: string; name?: string }) ?? { id: '', email: '', name: '' };
    }
  },
};
