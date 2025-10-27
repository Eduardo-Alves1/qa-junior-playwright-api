import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test.describe('Testando DELET para apiGoRest', () => {
    test('Deve deletar um usuário existente @deleteUser', async ({ request }) => {
        // Carregar o contexto do usuário a partir do arquivo JSON
        const contextData = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'data/context.json'), 'utf8'));
        const userId = contextData.id;
        console.log('ID DO USUÁRIO A SER EXCLUÍDO >> ', userId);

        // Deletar o usuário
        const res = await request.delete(`users/${userId}`,
            {
                headers: {
                    'Authorization': `Bearer ${process.env.ACCESS_TOKEN}`
                }
            }
        );
        expect(res.status()).toBe(204); // Status 204 No Content indica sucesso na exclusão

        // Verificar se o usuário foi realmente excluído
        const getRes = await request.get(`users/${userId}`);
        expect(getRes.status()).toBe(404); // Status 404 Not Found indica que o usuário não existe mais
    });
});