import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AppShell from '../components/AppShell';
import TiltCard from '../components/TiltCard';
import MotionButton from '../components/MotionButton';
import api from '../lib/api';

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/projects').then(({ data }) => setProjects(data.projects)).finally(() => setLoading(false));
  }, []);

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl text-paper">Your projects</h1>
        <MotionButton
          as={Link}
          to="/new"
          className="px-5 py-2.5 rounded-full bg-emerald text-paper text-sm font-medium inline-block"
        >
          New project
        </MotionButton>
      </div>

      {loading && <p className="text-paper/50 font-mono text-sm">Loading…</p>}

      {!loading && projects.length === 0 && (
        <div className="text-center py-24 border border-dashed border-white/10 rounded-2xl">
          <p className="text-paper/60 mb-4">You haven&apos;t redesigned a room yet.</p>
          <Link to="/new" className="text-emerald hover:underline text-sm">Start your first redesign →</Link>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {projects.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
          >
            <Link to={`/projects/${p.id}`} className="block">
              <TiltCard tiltStrength={5} className="rounded-xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md hover:border-emerald/50 transition-colors">
                <img src={p.original_image_url} alt={p.title || 'Room'} className="w-full h-32 object-cover" />
                <div className="p-3">
                  <p className="text-sm text-paper">{p.room_type || 'Room'}</p>
                  <p className="text-xs text-paper/40 font-mono">{p.Generations?.length || 0} redesign(s)</p>
                </div>
              </TiltCard>
            </Link>
          </motion.div>
        ))}
      </div>
    </AppShell>
  );
}
