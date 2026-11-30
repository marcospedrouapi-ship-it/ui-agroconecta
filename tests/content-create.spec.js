import { expect, test } from '@playwright/test';

test('cria conteúdo com categoria selecionada', async ({ page }) => {
    let conteudos = [];
    let requisicaoCriacao;

    await page.route('**/api/categorias', route => route.fulfill({
        json: [{ id: 3, nome: 'Irrigação' }]
    }));
    await page.route('**/api/conteudos**', async route => {
        if (route.request().method() === 'POST') {
            requisicaoCriacao = route.request().postDataJSON();
            conteudos = [{ id: 11, ...requisicaoCriacao, categoria: { id: 3, nome: 'Irrigação' } }];
            await route.fulfill({ status: 200, json: conteudos[0] });
            return;
        }
        await route.fulfill({ json: conteudos });
    });

    await page.goto('/novo');
    await page.getByLabel('Título').fill('Uso consciente da água');
    await page.getByLabel('Descrição').fill('Programação da irrigação no campo.');
    await page.getByLabel('Categoria').selectOption('3');
    await page.getByRole('button', { name: 'Salvar publicação' }).click();

    await expect(page.getByRole('row', { name: /Uso consciente da água/ })).toContainText('Irrigação');
    expect(requisicaoCriacao).toMatchObject({
        titulo: 'Uso consciente da água',
        categoria: { id: 3 }
    });
});
