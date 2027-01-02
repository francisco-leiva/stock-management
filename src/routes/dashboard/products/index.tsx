import './products.css';
import { createFileRoute, Link } from '@tanstack/react-router';
import ErrorMsg from '@/components/dashboard/ErrorMsg';
import { getProducts } from '@/utils/getProducts';
import type { ProductsTable } from '@/utils/getProducts';
import { useProductsStore, setProdList } from '@/store/productsStore';

export const Route = createFileRoute('/dashboard/products/')({
  component: RouteComponent,
  loader: async () => {
    const prodList = useProductsStore.getState().prodList;
    const user = useProductsStore.getState().user;
    const userRole = user ? user.role : '';
    const isAdmin = userRole === 'admin';

    // prevents api call if product list exists
    if (prodList.length !== 0) return { productsError: null, isAdmin };

    let productsTable: ProductsTable = 'products_public';

    if (isAdmin) {
      productsTable = 'products_admin';
    }

    const { productsData, productsError } = await getProducts(productsTable);

    if (productsData) {
      setProdList(productsData);
    }

    return { productsError, isAdmin };
  },
});

function RouteComponent() {
  const { productsError, isAdmin } = Route.useLoaderData();
  const prodList = useProductsStore((s) => s.prodList);

  if (productsError) {
    console.error(productsError);

    return (
      <ErrorMsg
        className='prodError'
        msg='Ocurrió un error al cargar los productos'
      />
    );
  }

  return (
    <div className='dashboardMain'>
      <div id='productsContainer'>
        <div id='productsHeader'>
          <form action='/dashboard/products/search' role='search'>
            <input
              type='search'
              id='searchProd'
              name='searchProd'
              placeholder='Buscar producto'
            />
          </form>

          <Link to='/dashboard/products/newproduct'>Agregar producto</Link>
        </div>

        <div id='prodTableContainer'>
          <table id='prodTable'>
            <thead>
              <tr>
                <th>Codigo</th>
                <th>Descripcion</th>
                <th>Categoria</th>
                <th>Marca</th>
                {isAdmin ? <th>Costo</th> : ''}
                <th>Precio</th>
                <th>Creado</th>
                <th>Modificado</th>
              </tr>
            </thead>

            <tbody>
              {prodList?.map((prod) => {
                const formattedCreatedAt = new Date(
                  prod.created_at,
                ).toLocaleDateString('es-Es');

                const formattedModifiedAt = prod.modified_at
                  ? new Date(prod.modified_at).toLocaleDateString('es-ES')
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
