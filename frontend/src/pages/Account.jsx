import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import AppShell from '../components/AppShell';
import { useAuth } from '../context/AuthContext';

export default function Account() {
  const { user } = useAuth();
  const [params] = useSearchParams();
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (params.get('success') === 'true') setShowSuccess(true);
  }, [params]);

  return (
    <AppShell>
      <h1 className="font-display text-2xl text-paper mb-8">Account</h1>

      {showSuccess && (
        <div className="mb-6 px-4 py-3 rounded-lg bg-emerald/10 border border-emerald/30 text-emerald text-sm">
          Payment successful — your credits have been added.
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-white/10 bg-surface/50 p-6">
          <h2 className="font-mono text-xs uppercase tracking-wide text-gold mb-4">Profile</h2>
          <p className="text-paper mb-1">{user?.name}</p>
          <p className="text-paper/60 text-sm">{user?.email}</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-surface/50 p-6">
          <h2 className="font-mono text-xs uppercase tracking-wide text-gold mb-4">Plan & credits</h2>
          <p className="text-paper mb-1 capitalize">{user?.plan} plan</p>
          <p className="text-paper/60 text-sm mb-4">{user?.credits_remaining} credits remaining</p>
          <Link to="/pricing" className="text-emerald text-sm hover:underline">
            Upgrade or buy more credits →
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
