export default function FormField({ label, type = 'text', value, onChange, placeholder, required = true, error }) {
  return (
    <label className="block mb-4">
      <span className="block text-xs font-mono uppercase tracking-wide text-paper/50 mb-1.5">{label}</span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full bg-ink border border-white/10 rounded-lg px-3.5 py-2.5 text-paper placeholder:text-paper/30 focus:border-emerald outline-none transition-colors"
      />
      {error && <span className="block text-xs text-red-400 mt-1.5">{error}</span>}
    </label>
  );
}
