import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test.describe('Testando POST para api GoRest @postUser', () => {
    test('Criando um novo usuário', async ({ request }) => {
        const email = `teste.${Date.now()}@mail.com`;
        const nome = `Nome_${Date.now()}`;
        const response = await request.post('users', {
            data: {
                name: nome,
                email: email,
                gender: 'male',
                status: 'active',
            },
            headers: {
                'Authorization': `Bearer ${process.env.ACCESS_TOKEN}`,
            },
        });
        expect(response.status()).toBe(201); // VALIDAÇÃO DE STATUS CODE
        const user = await response.json(); // SALVANDO O JSON EM UMA VARIÁVEL
        expect(user).toHaveProperty('id');
        expect(user.name).toBe(nome);
        expect(user.email).toBe(email);    
        expect(user.gender).toBe('male');
        expect(user.status).toBe('active');

        // Persistindo o ID para usar em outros specs (GET/PUT/DELETE)
        const contextPath = path.join(process.cwd(), 'tests', 'data', 'context.json');
        await fs.promises.mkdir(path.dirname(contextPath), { recursive: true });
        await fs.promises.writeFile(
          contextPath,
          JSON.stringify({ id: user.id, name: user.name, email: user.email }, null, 2),
          'utf-8'
        );

        console.log('USUÁRIO  CRIADO', user)
    });
});