import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { request } from '../api/client';
import StatsChart from '../components/StatsChart';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (user?.role === 'admin') {
      request('/admin/stats').then(setStats).catch(() => setStats(null));
    }
  }, [user]);

  return (
    <section className="container section">
      <h2>Dashboard</h2>
      <p>Добредојде, {user?.fullName}</p>
      <div className="grid stats-grid">
        <div className="stat-box"><span>Role</span><strong>{user?.role}</strong></div>
        <div className="stat-box"><span>Email</span><strong>{user?.email}</strong></div>
      </div>
      {stats && (
        <>
          <div className="grid stats-grid">
            <div className="stat-box"><span>Users</span><strong>{stats.users}</strong></div>
            <div className="stat-box"><span>Services</span><strong>{stats.services}</strong></div>
            <div className="stat-box"><span>Bookings</span><strong>{stats.bookings}</strong></div>
            <div className="stat-box"><span>Categories</span><strong>{stats.categories}</strong></div>
          </div>
          <StatsChart data={stats.bookingsByStatus} />
        </>
      )}
    </section>
  );
}
