import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';


test.describe('Testando GET para api GoRest @getUsers', () => {

    test('Buscando a lista de usuários', async ({ request }) => {
        const response = await request.get('users');
        expect(response.status()).toBe(200); // VALIDAÇÃO DE STATUS CODE
        const users = await response.json(); // SALVANDO O JSON EM UMA VARIÁVEL
        expect(Array.isArray(users)).toBe(true); // VALIDAÇÃO SE O BODY É UM ARRAY
        expect(users.length).toBeGreaterThan(0); // SE O ARRAY TIVER MAIS DE 0 ELEMENTOS, ENTÃO É PQ HÁ USUÁRIOS

        // VALIDANDO A ESTRUTURA DE DADOS DE CADA USUÁRIO
        users.forEach(info => {
            expect(info).toHaveProperty('id');
            expect(info).toHaveProperty('name');
            expect(info).toHaveProperty('email');
            expect(info).toHaveProperty('gender');
            expect(info).toHaveProperty('status');  
        });
    });

    test('Buscando um usuário específico @getUserId', async ({ request }) => {
        const userId = Number(process.env.USER_ID);
        if (!userId) {
            test.skip(true, 'USER_ID indisponível (global-setup falhou ou API instável).');
        }
        const response = await request.get(`users/${userId}`);
        
        expect(response.status()).toBe(200);
        const user = await response.json();
        console.log(userId);
        console.log(user);

        // VALIDANDO O TIPO DE CADA DADO
        expect(typeof user.id).toBe('number');
        expect(typeof user.name).toBe('string');
        expect(typeof user.email).toBe('string');
        expect(typeof user.gender).toBe('string');
        expect(typeof user.status).toBe('string'); 
    });

    test('Buscando o usuário criado na Spec do Post @getUserCreated', async ({ request }) => {
        const contextPath = path.join(process.cwd(), 'tests', 'data', 'context.json');
        const contextData = JSON.parse(await fs.promises.readFile(contextPath, 'utf-8'));
        const userId = contextData.id;

        // Coloquei uma espera curta para garantir que o usuário recém-criado esteja disponível
        let response;
        const maxAttempts = 6; // ~3 segundos
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            const res = await request.get(`users/${userId}`);
            if (res.status() === 200) { response = res; break; }
            await new Promise(r => setTimeout(r, 500));
        }
        if (!response) {
            // última tentativa apenas para log
            const last = await request.get(`users/${userId}`);
            const body = await last.text();
            console.log('Ainda não disponível após polling. Última resposta:', last.status(), body);
            response = last;
        }

        expect(response.status()).toBe(200);
        const user = await response.json();
        expect(user.id).toBe(userId);
        expect(user.name).toBe(contextData.name);
        expect(user.email).toBe(contextData.email);
        console.log(user);
    })

});

