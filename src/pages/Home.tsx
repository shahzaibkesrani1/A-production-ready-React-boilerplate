import { Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';

export function Home() {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        React + Vite + Tailwind + Redux Boilerplate
      </h1>
      <p className="text-gray-600 max-w-xl mx-auto mb-8">
        A ready-to-use starter with authentication, persisted state, and routing.
        Run <code className="bg-gray-200 px-1.5 py-0.5 rounded">npm install</code> then{' '}
        <code className="bg-gray-200 px-1.5 py-0.5 rounded">npm run dev</code> to start.
      </p>
      {isAuthenticated ? (
        <Link
          to="/dashboard"
          className="inline-block px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700"
        >
          Go to Dashboard
        </Link>
      ) : (
        <div className="flex gap-4 justify-center">
          <Link
            to="/login"
            className="px-6 py-3 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-900"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700"
          >
            Register
          </Link>
        </div>
      )}
    </div>
  );
}
