import { createFileRoute } from '@tanstack/react-router';
import { getUser } from '@/utils/getUser';
import { getProducts } from '@/utils/getProducts';
import type { ProductsTable } from '@/utils/getProducts';

const adminUserIds = [
  '431151c0-0244-40cb-836b-dae344cc4c36',
  '798dcce7-a9be-41f5-88a9-3872a88d6dc1',
];

export const Route = createFileRoute('/dashboard/products/')({
  component: RouteComponent,
  loader: async () => {
    const { userData, userError } = await getUser();

    if (!userData) {
      return { userError };
    }

    const userId = userData[0].id;
    const isAdmin = adminUserIds.includes(userId);

    let productsTable: ProductsTable = 'products_public';

    if (isAdmin) {
      productsTable = 'products_admin';
    }

    const { productsData, productsError } = await getProducts(productsTable);

    return { productsData, productsError, productsTable };
  },
});

function RouteComponent() {
  const { productsData, productsError, userError, productsTable } =
    Route.useLoaderData();

  if (!productsData) {
    console.error(productsError || userError);
  }

  return (
    <div className='dashboardMain'>
      <div id='productsContainer'>
        <div id='productsHeader'>
          <form action='/dashboard/products/search' role='search'>
            <input type='search' placeholder='Buscar producto' />
          </form>

          <button>+ Nuevo producto</button>
        </div>

        <div>
          <table>
            <thead>
              <tr>
                <th>Codigo</th>
                <th>Descripcion</th>
                <th>Categoria</th>
                <th>Marca</th>
                {productsTable == 'products_admin' ? <th>Costo</th> : ''}
                <th>Precio</th>
                <th>Creado</th>
                <th>Modificado</th>
              </tr>
            </thead>

            <tbody>
              {productsData?.map((prod) => {
                const formattedCreatedAt = new Date(
                  prod.created_at,
                ).toLocaleDateString('es-Es', {
                  hour: '2-digit',
                  minute: '2-digit',
                  hour12: false,
                });

                const formattedModifiedAt = prod.modified_at
                  ? new Date(prod.modified_at).toLocaleDateString('es-ES', {
                      hour: '2-digit',
                      minute: '2-digit',
                      hour12: false,
                    })
                  : '';

                return (
                  <tr key={prod.id}>
                    <td>{prod.sku}</td>
                    <td>{prod.description}</td>
                    <td>{prod.category}</td>
                    <td>{prod.brand}</td>
                    {prod.cost ? <td>{prod.cost}</td> : ''}
                    <td>{prod.price}</td>
                    <td>{formattedCreatedAt}</td>
                    <td>{formattedModifiedAt}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
