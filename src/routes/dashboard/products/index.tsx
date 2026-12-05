import { createFileRoute } from '@tanstack/react-router';
import { getUser } from '@/utils/getUser';
import { getProducts } from '@/utils/getProducts';

export const Route = createFileRoute('/dashboard/products/')({
  component: RouteComponent,
  loader: async () => {
    const { userData, userError } = await getUser();

    const { productsData, productsError } = await getProducts('products');
  },
});

function RouteComponent() {
  return (
    <div className='dashboardMain'>
      <div id='productsContainer'>Hello "/dashboard/products"!</div>
    </div>
  );
}
