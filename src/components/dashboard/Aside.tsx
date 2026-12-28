import { supabase } from '@/utils/supabase';
import { Link, useNavigate } from '@tanstack/react-router';
import { resetStore } from '@/store/productsStore';

export default function Aside() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    resetStore();
    navigate({ to: '/' });
  };

  return (
    <aside id='dashboardAside'>
      <div id='asideHeader'>
        <input
          type='checkbox'
          name='asideCheckbox'
          id='asideCheckbox'
          aria-label='asideCheckbox'
        />

        <label htmlFor='asideCheckbox'>
          <img
            src='./images/aside/sidebar.svg'
            alt='Close sidebar'
            width={28}
            height={28}
          />
        </label>
      </div>

      <nav>
        <ul>
          <li>
            <Link to='/dashboard'>
              <img
                src='./images/aside/home.svg'
                alt='Home'
                width={28}
                height={28}
              />

              <span>Inicio</span>
            </Link>
          </li>

          <li>
            <Link to='/dashboard/products'>
              <img
                src='./images/aside/data.svg'
                alt='Products'
                width={28}
                height={28}
              />

              <span>Productos</span>
            </Link>
          </li>

          <li>
            <Link to='/dashboard/sales'>
              <img
                src='./images/aside/billing.svg'
                alt='Sales'
                width={28}
                height={28}
              />

              <span>Ventas</span>
            </Link>
          </li>

          <li>
            <Link to='/dashboard/sendtobranch'>
              <img
                src='./images/aside/shipping-box.svg'
                alt='Send to branch'
                width={28}
                height={28}
              />

              <span>Envíos sucursal</span>
            </Link>
          </li>
        </ul>
      </nav>

      <button
        id='asideCloseSession'
        className='closeSessionButton'
        onClick={handleLogout}
      >
        <img
          src='./images/aside/exit.svg'
          alt='Close session'
          width={28}
          height={28}
        />

        <span>Cerrar sesión</span>
      </button>
    </aside>
  );
}
