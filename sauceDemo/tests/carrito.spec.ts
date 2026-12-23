import { test, expect } from '../fixtures/Paginas';

test.describe('Carrito', () => {

  test('agregar y quitar un producto', async ({ loginPage, inventarioPage }) => {
    await loginPage.abrir();
    await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);

    await inventarioPage.agregarProducto('Sauce Labs Backpack');
    await expect(inventarioPage.encabezado.contadorCarrito).toHaveText('1');

    await inventarioPage.quitarProducto('Sauce Labs Backpack');
    await expect(inventarioPage.encabezado.contadorCarrito).toBeHidden();
  });

  test('el carrito muestra los productos agregados', async ({ carritoConProducto }) => {
    await expect(carritoConProducto.items).toHaveCount(1);
    await expect(carritoConProducto.items.first()).toContainText('Sauce Labs Backpack');
  });

  test('seguir comprando vuelve al catálogo', async ({ loginPage, inventarioPage, carritoPage, page }) => {
    await loginPage.abrir();
    await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);

    await inventarioPage.encabezado.irAlCarrito();
    await carritoPage.seguirComprando();
    await expect(page).toHaveURL(/inventory/);
  });
});
