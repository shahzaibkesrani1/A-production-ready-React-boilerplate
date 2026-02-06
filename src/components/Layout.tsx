import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { logout } from '../store/slices/authSlice';

export function Layout() {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <nav className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold text-gray-800 hover:text-gray-600">
            Boiler Plate
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-gray-600 hover:text-gray-900">
              Home
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">
                  Dashboard
                </Link>
                <span className="text-gray-500 text-sm">{user?.email}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-md"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-gray-900 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </nav>
      </header>
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-gray-900 text-gray-300 mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="space-y-2">
              <p className="text-white font-semibold text-lg">Hi 👋, I&apos;m Shahzaib Kesrani</p>
              <p className="text-sm text-gray-400 max-w-md">
                Senior Frontend Developer | React & Next.js | AI-Enhanced Web Experiences. I build scalable, high-performance, and user-centric web applications with modern frontend technologies and AI-powered features.
              </p>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <span className="text-gray-500 font-medium">Connect</span>
              <a
                href="https://github.com/shahzaibkesrani1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
              >
                GitHub · @shahzaibkesrani1
              </a>
              <a
                href="https://www.linkedin.com/in/shahzaib-kesrani"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
              >
                LinkedIn · Shahzaib Kesrani
              </a>
              <a
                href="https://shahzaibkesrani.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white transition-colors"
              >
                Portfolio · shahzaibkesrani.vercel.app
              </a>
            </div>
          </div>
          <p className="mt-8 pt-6 border-t border-gray-800 text-gray-500 text-xs text-center">
            Built with React, Vite, Tailwind & Redux · © {new Date().getFullYear()} Shahzaib Kesrani
          </p>
        </div>
      </footer>
    </div>
  );
}
