import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { getUser } from '@/utils/getUser';

export const Route = createFileRoute('/dashboard/')({
  component: RouteComponent,
  loader: async () => {
    const { userData, userError } = await getUser();

    return { userData, userError };
  },
});

function RouteComponent() {
  const { userData, userError } = Route.useLoaderData();
  const [name, setName] = useState('@usuario');

  useEffect(() => {
    if (userError) {
      console.error(userError);
    }

    if (userData) {
      const userName = userData[0].name;
      setName(userName);
    }
  }, []);

  return (
    <div className='dashboardMain'>
      <div id='indexContainer'>
        <img
          src='./images/byn-logo.svg'
          alt='Logo Blanco y Negro'
          width={150}
          height={150}
        />

        <h2>Bienvenido {name}</h2>
      </div>
    </div>
  );
}
