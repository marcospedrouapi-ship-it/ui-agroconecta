import { expect, test } from '@playwright/test';

test('lista conteúdos e confirma a exclusão', async ({ page }) => {
    let conteudos = [
        { id: 7, titulo: 'Rotação de culturas', descricao: 'Prática para o solo', categoria: { id: 2, nome: 'Cultivo' } }
    ];

    await page.route('**/api/conteudos**', async route => {
        const request = route.request();
        if (request.method() === 'DELETE') {
            conteudos = [];
            await route.fulfill({ status: 200, body: '' });
            return;
        }
        await route.fulfill({ json: conteudos });
    });
    page.on('dialog', dialog => dialog.accept());

    await page.goto('/');
    await expect(page.getByRole('row', { name: /Rotação de culturas/ })).toContainText('Cultivo');
    await page.getByRole('button', { name: 'Excluir Rotação de culturas' }).click();
    await expect(page.getByText('Ainda não há conteúdos publicados.')).toBeVisible();
});
