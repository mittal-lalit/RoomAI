import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '../components/AppShell';
import UploadStep from '../components/UploadStep';
import StyleSelectStep from '../components/StyleSelectStep';
import GeneratingState from '../components/GeneratingState';
import CompareSlider from '../components/CompareSlider';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../lib/api';

const STEPS = ['upload', 'style', 'generating', 'results'];

export default function NewProject() {
  const { refresh } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState('upload');
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [style, setStyle] = useState(null);
  const [project, setProject] = useState(null);
  const [generation, setGeneration] = useState(null);
  const [error, setError] = useState('');

  const handleUploaded = (uploadedFile) => {
    setFile(uploadedFile);
    setPreviewUrl(URL.createObjectURL(uploadedFile));
  };

  const handleGenerate = async () => {
    setError('');
    setStep('generating');
    try {
      const formData = new FormData();
      formData.append('image', file);
      const { data: projectData } = await api.post('/projects', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setProject(projectData.project);

      const { data: genData } = await api.post('/generations', {
        project_id: projectData.project.id,
        style_name: style,
      });
      setGeneration(genData.generation);
      await refresh(); // update credits in topbar
      setStep('results');
    } catch (err) {
      setError(err.response?.data?.error || 'Generation failed. Please try again.');
      setStep('style');
    }
  };

  const currentIndex = STEPS.indexOf(step);

  return (
    <AppShell>
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-10 font-mono text-xs text-paper/40">
        {['Upload', 'Style', 'Generate', 'Results'].map((label, i) => (
          <span key={label} className={`flex items-center gap-2 ${i <= currentIndex ? 'text-gold' : ''}`}>
            {i > 0 && <span className="text-paper/20">→</span>}
            {label}
          </span>
        ))}
      </div>

      {error && (
        <div className="mb-6 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
          {error}
        </div>
      )}

      {step === 'upload' && (
        <div>
          <UploadStep onUploaded={handleUploaded} />
          <button
            disabled={!file}
            onClick={() => setStep('style')}
            className="mt-8 px-6 py-2.5 rounded-full bg-emerald text-paper font-medium hover:bg-emerald/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </div>
      )}

      {step === 'style' && (
        <div>
          <StyleSelectStep selected={style} onSelect={setStyle} />
          <div className="flex items-center gap-3 mt-8">
            <button onClick={() => setStep('upload')} className="px-5 py-2.5 text-paper/60 hover:text-paper transition-colors text-sm">
              Back
            </button>
            <button
              disabled={!style}
              onClick={handleGenerate}
              className="px-6 py-2.5 rounded-full bg-emerald text-paper font-medium hover:bg-emerald/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Generate redesign (1 credit)
            </button>
          </div>
        </div>
      )}

      {step === 'generating' && <GeneratingState />}

      {step === 'results' && project && generation && (
        <div>
          <h2 className="font-display text-2xl text-paper mb-1">Your {generation.style_name.toLowerCase()} redesign</h2>
          <p className="text-paper/60 text-sm mb-6">Drag the divider to compare.</p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <CompareSlider
                beforeSrc={project.original_image_url}
                afterSrc={generation.generated_image_url}
                beforeLabel="Before"
                afterLabel={generation.style_name}
              />
              <div className="flex items-center gap-3 mt-4">
                <a
                  href={generation.generated_image_url}
                  download
                  className="px-5 py-2 rounded-full bg-white/5 text-paper text-sm hover:bg-white/10 transition-colors"
                >
                  Download image
                </a>
                <button
                  onClick={() => {
                    showToast('Project saved to your dashboard.');
                    navigate('/dashboard');
                  }}
                  className="px-5 py-2 rounded-full bg-emerald text-paper text-sm hover:bg-emerald/90 transition-colors"
                >
                  Save to dashboard
                </button>
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wide text-gold mb-3">Color palette</h3>
              <div className="grid grid-cols-2 gap-2 mb-8">
                {generation.color_palette?.map((c) => (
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

              <h3 className="font-mono text-xs uppercase tracking-wide text-gold mb-3">Shop the look</h3>
              <ul className="space-y-3">
                {generation.shopping_suggestions?.map((item) => (
                  <li key={item.category} className="text-sm">
                    <span className="text-paper font-medium">{item.category}: </span>
                    <span className="text-paper/60">{item.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
