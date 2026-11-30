import { expect, test } from '@playwright/test';

test('carrega e atualiza conteúdo existente', async ({ page }) => {
    let conteudo = {
        id: 12,
        titulo: 'Plantio inicial',
        descricao: 'Orientações básicas.',
        categoria: { id: 4, nome: 'Manejo' }
    };

    await page.route('**/api/categorias', route => route.fulfill({
        json: [{ id: 4, nome: 'Manejo' }, { id: 5, nome: 'Solo' }]
    }));
    await page.route('**/api/conteudos**', async route => {
        const request = route.request();
        if (request.method() === 'PUT') {
            conteudo = { ...conteudo, ...request.postDataJSON(), categoria: { id: 5, nome: 'Solo' } };
            await route.fulfill({ status: 200, json: conteudo });
            return;
        }
        await route.fulfill({ json: [conteudo] });
    });
    await page.route('**/api/conteudos/12', async route => {
        if (route.request().method() === 'GET') {
            await route.fulfill({ json: conteudo });
            return;
        }
        await route.fallback();
    });

    await page.goto('/editar/12');
    await expect(page.getByLabel('Título')).toHaveValue('Plantio inicial');
    await page.getByLabel('Título').fill('Plantio atualizado');
    await page.getByLabel('Categoria').selectOption('5');
    await page.getByRole('button', { name: 'Atualizar publicação' }).click();

    await expect(page.getByRole('row', { name: /Plantio atualizado/ })).toContainText('Solo');
});
