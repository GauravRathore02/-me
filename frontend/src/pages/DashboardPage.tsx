import { useEffect, useState } from 'react';
import { getMetrics } from '../api';
import { useAuth } from '../context/AuthContext';
import type { Metric } from '../types';

export function DashboardPage() {
  const { token } = useAuth();
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function load() {
      if (!token) return;
      const data = await getMetrics(token);
      if (mounted) {
        setMetrics(data);
        setLoading(false);
      }
    }

    load().catch(() => setLoading(false));

    return () => {
      mounted = false;
    };
  }, [token]);

  return (
    <section>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-1 text-slate-600">Your life areas at a glance.</p>

      {loading ? (
        <p className="mt-6 text-slate-600">Loading metrics...</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((metric) => (
            <article key={metric.id} className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-sm font-semibold uppercase text-slate-500">{metric.title}</h2>
              <p className="mt-2 text-3xl font-bold text-slate-900">{metric.value}</p>
              <p className="mt-2 text-sm text-slate-600">{metric.note}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
