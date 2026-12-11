import './products.css';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/dashboard/products/newproduct')({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/dashboard/products/newproduct"!</div>;
}
