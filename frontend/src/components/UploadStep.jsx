import { useState, useCallback, useRef } from 'react';

export default function UploadStep({ onUploaded }) {
  const [preview, setPreview] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const handleFile = useCallback(
    (file) => {
      if (!file) return;
      const allowed = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowed.includes(file.type)) {
        setError('Please upload a JPG, PNG, or WEBP image.');
        return;
      }
      if (file.size > 8 * 1024 * 1024) {
        setError('Image must be under 8MB.');
        return;
      }
      setError('');
      setPreview(URL.createObjectURL(file));
      onUploaded(file);
    },
    [onUploaded]
  );

  return (
    <div>
      <h2 className="font-display text-2xl text-paper mb-1">Upload your room</h2>
      <p className="text-paper/60 text-sm mb-6">A clear, well-lit photo gives the best results.</p>

      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files?.[0]); }}
        className={`relative rounded-2xl border-2 border-dashed cursor-pointer transition-colors aspect-[16/9] flex items-center justify-center overflow-hidden ${
          dragOver ? 'border-emerald bg-emerald/5' : 'border-white/15 bg-surface/50'
        }`}
      >
        {preview ? (
          <img src={preview} alt="Room preview" className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <div className="text-center px-6">
            <p className="text-paper/70 mb-1">Drag and drop, or click to browse</p>
            <p className="text-paper/40 text-xs font-mono">JPG, PNG, or WEBP — up to 8MB</p>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>

      {error && <p className="text-red-400 text-sm mt-3">{error}</p>}

      {preview && (
        <button
          onClick={() => inputRef.current?.click()}
          className="mt-3 text-sm text-paper/60 hover:text-paper transition-colors"
        >
          Choose a different photo
        </button>
      )}
    </div>
  );
}
