import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/gym', label: 'Gym' },
  { to: '/money', label: 'Money' },
  { to: '/routine', label: 'Routine' },
  { to: '/business', label: 'Business' }
];

export function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-7xl">
        <aside className="w-64 border-r border-slate-200 bg-white p-6">
          <Link to="/" className="text-2xl font-bold text-indigo-600">
            LifeOS
          </Link>
          <p className="mt-1 text-sm text-slate-500">Personal operating system</p>

          <nav className="mt-8 space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-indigo-100 text-indigo-700' : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-10 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
            Logged in as <span className="font-semibold">{user?.username}</span>
          </div>

          <button
            type="button"
            onClick={logout}
            className="mt-4 w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            Logout
          </button>
        </aside>

        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
