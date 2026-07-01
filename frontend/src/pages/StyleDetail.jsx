import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import TiltCard from '../components/TiltCard';
import MotionButton from '../components/MotionButton';
import { getStyleBySlug, STYLES } from '../data/styles';
import NotFound from './NotFound';

export default function StyleDetail() {
  const { slug } = useParams();
  const style = getStyleBySlug(slug);

  if (!style) return <NotFound />;

  const otherStyles = STYLES.filter((s) => s.slug !== style.slug).slice(0, 4);

  return (
    <div className="min-h-screen bg-ink">
      <Navbar />

      {/* HERO */}
      <section className="relative px-6 pt-8 pb-16 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/" className="text-paper/50 text-sm hover:text-paper transition-colors mb-6 inline-block">
            ← Back to RoomAI
          </Link>
          <p className="font-mono text-xs uppercase tracking-widest text-gold mb-3">Style guide</p>
          <h1 className="font-display text-4xl sm:text-5xl text-paper mb-4">{style.name}</h1>
          <p className="text-paper/70 text-lg max-w-xl mb-8">{style.tagline}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl overflow-hidden border border-white/10"
        >
          <img src={style.cover} alt={style.name} className="w-full h-[380px] sm:h-[460px] object-cover" />
        </motion.div>
      </section>

      {/* DESCRIPTION + PALETTE + TRAITS */}
      <section className="px-6 py-16 max-w-6xl mx-auto border-t border-white/5">
        <div className="grid md:grid-cols-3 gap-10">
          <Reveal className="md:col-span-2">
            <h2 className="font-display text-2xl text-paper mb-4">The look</h2>
            <p className="text-paper/70 leading-relaxed mb-8">{style.description}</p>

            <h3 className="font-mono text-xs uppercase tracking-wide text-gold mb-4">Defining traits</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {style.traits.map((trait) => (
                <li key={trait} className="text-sm text-paper/70 flex items-start gap-2">
                  <span className="text-emerald mt-0.5">✓</span>
                  {trait}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <h3 className="font-mono text-xs uppercase tracking-wide text-gold mb-4">Typical palette</h3>
            <div className="grid grid-cols-2 gap-2 mb-8">
              {style.palette.map((hex) => (
                <div key={hex} className="rounded-lg border border-white/10 p-3" style={{ backgroundColor: hex + '22' }}>
                  <span className="block w-full h-8 rounded mb-2" style={{ backgroundColor: hex }} />
                  <span className="block text-[10px] font-mono text-paper/50">{hex}</span>
                </div>
              ))}
            </div>

            <TiltCard tiltStrength={4} className="rounded-2xl border border-emerald/30 bg-emerald/10 backdrop-blur-md p-6">
              <p className="font-display text-lg text-paper mb-2">See it in your room</p>
              <p className="text-paper/60 text-sm mb-5">Upload a photo and get a free {style.name.toLowerCase()} redesign in seconds.</p>
              <MotionButton
                as={Link}
                to="/signup"
                className="block text-center py-2.5 rounded-full bg-emerald text-paper text-sm font-medium"
              >
                Try {style.name} free
              </MotionButton>
            </TiltCard>
          </Reveal>
        </div>
      </section>

      {/* GALLERY */}
      <section className="px-6 py-16 max-w-6xl mx-auto border-t border-white/5">
        <Reveal>
          <h2 className="font-display text-2xl text-paper mb-8">More {style.name.toLowerCase()} rooms</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {style.gallery.map((img, i) => (
            <Reveal key={img} delay={i * 0.06}>
              <TiltCard tiltStrength={5} className="rounded-xl overflow-hidden border border-white/10">
                <img src={img} alt={`${style.name} room ${i + 1}`} className="w-full h-44 object-cover" />
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* OTHER STYLES */}
      <section className="px-6 py-16 max-w-6xl mx-auto border-t border-white/5">
        <Reveal>
          <h2 className="font-display text-2xl text-paper mb-8">Explore other styles</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {otherStyles.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06}>
              <Link to={`/styles/${s.slug}`} className="block">
                <TiltCard className="group relative rounded-xl overflow-hidden border border-white/10">
                  <img src={s.cover} alt={s.name} className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
                  <p className="absolute bottom-3 left-3 font-display text-paper">{s.name}</p>
                </TiltCard>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
