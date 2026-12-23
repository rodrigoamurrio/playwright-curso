import { test, expect } from '../fixtures/Paginas';
import { leerJson } from '../utils/datos';

const casos = leerJson('checkout.json');

test.describe('Checkout', () => {

  for (const caso of casos) {
    test(`checkout ${caso.caso} muestra un error`, async ({ loginPage, checkoutPage }) => {
      await loginPage.abrir();
      await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);
      await checkoutPage.abrir();

      await checkoutPage.completarDatos(caso.nombre, caso.apellido, caso.postal);
      await expect(checkoutPage.mensajeError).toHaveText(caso.error);
    });
  }

  test('compra completa de un producto', { tag: '@smoke' }, async ({ loginPage, inventarioPage, carritoPage, checkoutPage }) => {
    await loginPage.abrir();
    await loginPage.iniciarSesion(process.env.USUARIO!, process.env.CLAVE!);

    await inventarioPage.agregarProducto('Sauce Labs Backpack');
    await inventarioPage.encabezado.irAlCarrito();
    await carritoPage.irAlCheckout();

    await checkoutPage.completarDatos('Ana', 'Pérez', '0000');
    await expect(checkoutPage.total).toContainText('32.39');
    await checkoutPage.finalizarCompra();
    await expect(checkoutPage.mensajeFinal).toBeVisible();
  });
});
