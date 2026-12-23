import { test, expect } from '../fixtures/Paginas';
import { ENDPOINTS } from '../api/endpoint';


test('la pantalla muestra lo que responde la API (respuesta simulada)', async ({ page, frutasPage }) => {
  await page.route(ENDPOINTS.frutas, async (route) => {
    await route.fulfill({ json: [{ name: 'Fruta QA', id: 1 }] });
  });
  await frutasPage.abrir();
  await expect(frutasPage.fruta('Fruta QA')).toBeVisible();
  await expect(frutasPage.fruta('Strawberry')).toHaveCount(0);
});

test('la pantalla muestra lo que responde la API (respuesta simulada) vacio', async ({ page, frutasPage }) => {
  await page.route(ENDPOINTS.frutas, async (route) => {
    await route.fulfill({ json: [] });
  });
  await frutasPage.abrir();
  await expect(frutasPage.fruta('Fruta QA')).not.toBeVisible();
  await expect(frutasPage.fruta('Strawberry')).toHaveCount(0);
});

test('agregar un dato a la respuesta real', async ({ page, frutasPage }) => {
  await page.route(ENDPOINTS.frutas, async (route) => {
    const respuesta = await route.fetch();          // la respuesta real del servidor
    const json = await respuesta.json();
    json.push({ name: 'Fruta QA', id: 100 });       // se le agrega una fruta
    await route.fulfill({ response: respuesta, json });
  });
  await frutasPage.abrir();
  await expect(frutasPage.fruta('Strawberry')).toBeVisible();
  await expect(frutasPage.fruta('Fruta QA')).toBeVisible();
});

test('si la API falla, la lista no aparece', async ({ page, frutasPage }) => {
  await page.route(ENDPOINTS.frutas, async (route) => {
    await route.fulfill({ status: 500, body: 'Error interno' });
  });
  await frutasPage.abrir();
  await expect(frutasPage.fruta('Strawberry')).toHaveCount(0);
});

test('quitar el primer dato de la respuesta real', async ({ page, frutasPage }) => {

  await page.route(ENDPOINTS.frutas, async (route) => {
    const respuesta = await route.fetch();
    const json = await respuesta.json();

    json.shift();

    await route.fulfill({
      response: respuesta,
      json: json
    });
  });

  await frutasPage.abrir();

  await expect(frutasPage.fruta('Strawberry')).toHaveCount(0);
});


