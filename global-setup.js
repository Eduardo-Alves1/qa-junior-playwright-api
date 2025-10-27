import { request as apiRequest } from '@playwright/test';

export default async () => {
// Cria um contexto de API independente do runner
const api = await apiRequest.newContext({
  baseURL: 'https://gorest.co.in/public/v2/',
});

// Tenta obter /users com algumas tentativas (para lidar com 522/erros transitórios)
let res;
const maxAttempts = 5;
for (let attempt = 1; attempt <= maxAttempts; attempt++) {
  try {
    res = await api.get('users');
    if (res.status() === 200) break;
    console.warn(`global-setup: tentativa ${attempt} falhou (status ${res.status()}).`);
  } catch (err) {
    console.warn(`global-setup: erro de rede na tentativa ${attempt}:`, err?.message ?? err);
  }
  await new Promise(r => setTimeout(r, attempt * 1000));
}

// Se ainda falhar, não quebre a suíte — prossiga sem USER_ID
if (!res || res.status() !== 200) {
  console.warn('global-setup: não foi possível obter /users (ex.: 522). Prosseguindo sem USER_ID.');
  await api.dispose();
  return;
}

const users = await res.json();
if (!Array.isArray(users) || users.length === 0) {
  console.warn('global-setup: lista de usuários vazia. Prosseguindo sem USER_ID.');
  await api.dispose();
  return;
}

const userId = users[0].id;
process.env.USER_ID = String(userId);
await api.dispose();
};