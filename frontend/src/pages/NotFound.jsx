import { Link } from 'react-router-dom';
import BlueprintGrid from '../components/BlueprintGrid';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-6 relative overflow-hidden">
      <BlueprintGrid className="opacity-50" />
      <div className="relative text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-gold mb-4">404</p>
        <h1 className="font-display text-3xl text-paper mb-3">This room doesn&apos;t exist.</h1>
        <p className="text-paper/60 mb-8">The page you&apos;re looking for has been moved or removed.</p>
        <Link to="/" className="px-6 py-2.5 rounded-full bg-emerald text-paper text-sm font-medium hover:bg-emerald/90 transition-colors">
          Back to RoomAI
        </Link>
      </div>
    </div>
  );
}
