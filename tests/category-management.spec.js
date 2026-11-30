import { expect, test } from '@playwright/test';

test('cria, edita e exclui categorias', async ({ page }) => {
    let categorias = [{ id: 1, nome: 'Cultivo' }];

    await page.route('**/api/categorias**', async route => {
        const request = route.request();
        const url = new URL(request.url());
        const id = Number(url.pathname.split('/').pop());

        if (request.method() === 'POST') {
            categorias.push({ id: 2, ...request.postDataJSON() });
            await route.fulfill({ status: 200, json: categorias[1] });
            return;
        }
        if (request.method() === 'PUT') {
            categorias = categorias.map(categoria => categoria.id === id
                ? { ...categoria, ...request.postDataJSON() }
                : categoria);
            await route.fulfill({ status: 200, json: categorias.find(categoria => categoria.id === id) });
            return;
        }
        if (request.method() === 'DELETE') {
            categorias = categorias.filter(categoria => categoria.id !== id);
            await route.fulfill({ status: 200, body: '' });
            return;
        }
        await route.fulfill({ json: categorias });
    });
    page.on('dialog', dialog => dialog.accept());

    await page.goto('/categorias');
    await expect(page.getByRole('row', { name: /Cultivo/ })).toBeVisible();
    await page.getByLabel('Nome da categoria').fill('Irrigação');
    await page.getByRole('button', { name: 'Adicionar categoria' }).click();
    await expect(page.getByRole('row', { name: /Irrigação/ })).toBeVisible();

    await page.getByRole('button', { name: 'Editar Irrigação' }).click();
    await page.getByLabel('Nome da categoria').fill('Manejo de água');
    await page.getByRole('button', { name: 'Salvar categoria' }).click();
    await expect(page.getByRole('row', { name: /Manejo de água/ })).toBeVisible();

    await page.getByRole('button', { name: 'Excluir Manejo de água' }).click();
    await expect(page.getByRole('row', { name: /Manejo de água/ })).toHaveCount(0);
});
