import 'reflect-metadata';
import { validateEnv } from './env.validation';

const base = {
  DATABASE_URL: 'mysql://user:pass@localhost:3306/test',
  JWT_ACCESS_SECRET: 'access-secret-for-test',
  PAYMENT_WEBHOOK_SECRET: 'webhook-secret-for-test',
};

describe('validateEnv em um deploy Vercel', () => {
  it('usa o domínio do deploy quando não há URLs públicas explícitas', () => {
    const env = validateEnv({ ...base, VERCEL_URL: 'preview.vercel.app' });
    expect(env.FRONTEND_URL).toBe('https://preview.vercel.app');
    expect(env.API_URL).toBe('https://preview.vercel.app');
  });

  it('preserva o domínio público configurado pelo projeto', () => {
    const env = validateEnv({
      ...base,
      VERCEL_URL: 'preview.vercel.app',
      FRONTEND_URL: 'https://insurtech.example',
      API_URL: 'https://insurtech.example',
    });
    expect(env.FRONTEND_URL).toBe('https://insurtech.example');
    expect(env.API_URL).toBe('https://insurtech.example');
  });
});
