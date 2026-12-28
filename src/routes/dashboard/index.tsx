import { createFileRoute } from '@tanstack/react-router';
import { useProductsStore } from '@/store/productsStore';

export const Route = createFileRoute('/dashboard/')({
  component: RouteComponent,
});

function RouteComponent() {
  const user = useProductsStore((s) => s.user);
  const userName = user ? user.name : 'usuario';

  return (
    <div className='dashboardMain'>
      <div id='indexContainer'>
        <img
          src='./images/byn-logo.svg'
          alt='Logo Blanco y Negro'
          width={150}
          height={150}
        />

        <h2>Bienvenido {userName}</h2>
      </div>
    </div>
  );
}
