import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import AppShell from '../components/AppShell';
import CompareSlider from '../components/CompareSlider';
import { useToast } from '../context/ToastContext';
import api from '../lib/api';

export default function ProjectDetail() {
  const { id } = useParams();
  const { showToast } = useToast();
  const [project, setProject] = useState(null);
  const [activeGenIndex, setActiveGenIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/projects/${id}`)
      .then(({ data }) => setProject(data.project))
      .catch((err) => setError(err.response?.data?.error || 'Could not load this project.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <AppShell>
        <p className="text-paper/50 font-mono text-sm">Loading…</p>
      </AppShell>
    );
  }

  if (error || !project) {
    return (
      <AppShell>
        <p className="text-red-400 text-sm mb-4">{error || 'Project not found.'}</p>
        <Link to="/dashboard" className="text-emerald text-sm hover:underline">← Back to dashboard</Link>
      </AppShell>
    );
  }

  const generations = project.Generations || [];
  const activeGen = generations[activeGenIndex];

  return (
    <AppShell>
      <Link to="/dashboard" className="text-paper/50 text-sm hover:text-paper transition-colors mb-6 inline-block">
        ← Back to dashboard
      </Link>

      <h1 className="font-display text-2xl text-paper mb-1">
        {project.room_type || 'Room'} project
      </h1>
      <p className="text-paper/60 text-sm mb-6">
        {generations.length} redesign{generations.length !== 1 ? 's' : ''} saved
      </p>

      {generations.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl">
          <p className="text-paper/60 mb-4">No redesigns generated for this project yet.</p>
          <Link to="/new" className="text-emerald hover:underline text-sm">Start a new redesign →</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {/* Style tabs if there are multiple generations */}
            {generations.length > 1 && (
              <div className="flex gap-2 mb-4">
                {generations.map((gen, i) => (
                  <button
                    key={gen.id}
                    onClick={() => setActiveGenIndex(i)}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono transition-colors ${
                      i === activeGenIndex ? 'bg-emerald text-paper' : 'bg-white/5 text-paper/60 hover:bg-white/10'
                    }`}
                  >
                    {gen.style_name}
                  </button>
                ))}
              </div>
            )}

            {activeGen?.status === 'completed' ? (
              <CompareSlider
                beforeSrc={project.original_image_url}
                afterSrc={activeGen.generated_image_url}
                beforeLabel="Before"
                afterLabel={activeGen.style_name}
              />
            ) : (
              <div className="rounded-2xl border border-white/10 aspect-[4/3] flex items-center justify-center">
                <p className="text-paper/50 text-sm">This redesign {activeGen?.status === 'failed' ? 'failed' : 'is still processing'}.</p>
              </div>
            )}

            {activeGen?.generated_image_url && (
              <div className="flex items-center gap-3 mt-4">
                <a
                  href={activeGen.generated_image_url}
                  download
                  className="px-5 py-2 rounded-full bg-white/5 text-paper text-sm hover:bg-white/10 transition-colors"
                >
                  Download image
                </a>
                <Link
                  to="/new"
                  className="px-5 py-2 rounded-full bg-emerald text-paper text-sm hover:bg-emerald/90 transition-colors"
                >
                  Generate another style
                </Link>
              </div>
            )}
          </div>

          <div>
            {activeGen?.color_palette && (
              <>
                <h3 className="font-mono text-xs uppercase tracking-wide text-gold mb-3">Color palette</h3>
                <div className="grid grid-cols-2 gap-2 mb-8">
                  {activeGen.color_palette.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => {
                        navigator.clipboard.writeText(c.hex);
                        showToast(`Copied ${c.hex}`);
                      }}
                      className="rounded-lg p-3 text-left border border-white/10 hover:border-white/25 transition-colors"
                      style={{ backgroundColor: c.hex + '22' }}
                    >
                      <span className="block w-full h-6 rounded mb-2" style={{ backgroundColor: c.hex }} />
                      <span className="block text-xs text-paper">{c.name}</span>
                      <span className="block text-[10px] font-mono text-paper/40">{c.hex}</span>
                    </button>
                  ))}
                </div>
              </>
            )}

            {activeGen?.shopping_suggestions && (
              <>
                <h3 className="font-mono text-xs uppercase tracking-wide text-gold mb-3">Shop the look</h3>
                <ul className="space-y-3">
                  {activeGen.shopping_suggestions.map((item) => (
                    <li key={item.category} className="text-sm">
                      <span className="text-paper font-medium">{item.category}: </span>
                      <span className="text-paper/60">{item.description}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      )}
    </AppShell>
  );
}
