import type { AuthResponse, Metric } from './types';

const BASE_URL = 'http://localhost:4000/api';

export async function login(username: string, password: string): Promise<AuthResponse> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  if (!res.ok) {
    throw new Error('Invalid username or password');
  }

  return res.json();
}

export async function getMetrics(token: string): Promise<Metric[]> {
  const res = await fetch(`${BASE_URL}/metrics`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) {
    throw new Error('Could not load metrics');
  }

  return res.json();
}
