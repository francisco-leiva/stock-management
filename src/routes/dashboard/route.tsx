import './dashboard.css';
import { createFileRoute, Outlet } from '@tanstack/react-router';
import { getSession } from '@/utils/getSession';
import { getUser } from '@/utils/getUser';
import Navbar from '@/components/dashboard/Navbar';
import Aside from '@/components/dashboard/Aside';
import ErrorMsg from '@/components/dashboard/ErrorMsg';
import { setUser } from '@/store/productsStore';

export const Route = createFileRoute('/dashboard')({
  component: RouteComponent,
  loader: async () => {
    const session = await getSession();

    if (!session) {
      throw Route.redirect({ to: '/' });
    }

    const { userData, userError } = await getUser();

    if (userData) {
      setUser(userData);
    }

    return { userError };
  },
});

function RouteComponent() {
  const { userError } = Route.useLoaderData();

  if (userError) {
    console.error(userError);

    return (
      <ErrorMsg
        className='userError'
        msg='Ocurrió un error al cargar el usuario'
      />
    );
  }

  return (
    <div id='dashboard'>
      <Navbar />
      <Aside />
      <Outlet />
    </div>
  );
}
