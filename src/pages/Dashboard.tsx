import { useAppSelector } from '../store/hooks';

export function Dashboard() {
  const { user } = useAppSelector((state) => state.auth);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Dashboard</h1>
      <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
        <p className="text-gray-600">
          Welcome, <span className="font-medium text-gray-900">{user?.name ?? user?.email}</span>.
        </p>
        <p className="text-sm text-gray-500 mt-2">
          This is a protected route. Your auth state is persisted across refreshes.
        </p>
      </div>
    </div>
  );
}
