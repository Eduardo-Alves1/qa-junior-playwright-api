import { test, expect } from '@playwright/test';


test.describe('Teste de Atualização de Usuário @putUser', () => {
    test('Atualizando o usuário ', async ({ request }) => {
        // Dados de atualização
        let nomeAtualizado = 'Nome_' + Date.now();
        let emailAtualizado = 'email_' + Date.now() + '@example.com';
        let generoAtualizado = 'male';
        const userId = Number(process.env.USER_ID);
        const updateData = await request.get(`users/${userId}`);
        console.log(updateData);
        const userData = await updateData.json();
        console.log('DADOS ANTES DA ATUALIZAÇÃO >> ', userData);
        userData.name = nomeAtualizado;
        userData.email = emailAtualizado;
        userData.gender = generoAtualizado;
        userData.status = 'active';
        // Atualizando o usuário
        const updateResponse = await request.put(`users/${userId}`, {
            data: userData,
            headers: {
                'Authorization': `Bearer ${process.env.ACCESS_TOKEN}`
            }
        });
        expect(updateResponse.status()).toBe(200);
        // Verificando se os dados foram atualizados
        const updatedUser = await request.get(`users/${userId}`);
        const updatedUserData = await updatedUser.json();
        expect(updatedUserData.name).toBe(nomeAtualizado);
        expect(updatedUserData.email).toBe(emailAtualizado);
        expect(updatedUserData.gender).toBe(generoAtualizado);
        console.log('DDADOS ATULIZADOS >> ', updatedUserData);
    })
})