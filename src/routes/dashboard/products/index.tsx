import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/dashboard/products/')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className='dashboardMain'>
      <div id='productsContainer'>Hello "/dashboard/products"!</div>
    </div>
  );
}
