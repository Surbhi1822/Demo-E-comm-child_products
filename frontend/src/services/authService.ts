import api from './axios';

export async function loginService(email: string, password: string) {
  const res = await api.post('/auth/login', { email, password });
  return res.data; // should be { token, user }
}

export async function signupService(name: string, email: string, password: string) {
  const res = await api.post('/auth/signup', { name, email, password });
  return res.data; // could be { token, user } or just { token }
}

export async function getMeService() {
  const res = await api.get('/auth/me');
  return res.data;
}
