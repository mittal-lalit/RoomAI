import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import TiltCard from '../components/TiltCard';
import { POSTS } from '../data/posts';

export default function Blog() {
  return (
    <div className="min-h-screen bg-ink">
      <Navbar />

      <section className="px-6 pt-8 pb-12 max-w-6xl mx-auto">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-gold mb-4">Inspiration</p>
          <h1 className="font-display text-4xl text-paper mb-3">Ideas, guides, and real redesigns</h1>
          <p className="text-paper/60 max-w-xl">Browse by style, or just get inspired before your next upload.</p>
        </Reveal>
      </section>

      <section className="px-6 pb-20 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6">
          {POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.07}>
              <Link to={`/inspiration/${post.slug}`} className="block h-full">
                <TiltCard tiltStrength={5} className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md h-full flex flex-col">
                  <img src={post.cover} alt={post.title} className="w-full h-44 object-cover" />
                  <div className="p-5 flex flex-col flex-1">
                    <span className="font-mono text-[10px] uppercase tracking-wide text-gold mb-2">{post.tag} · {post.readTime}</span>
                    <h3 className="font-display text-lg text-paper mb-2 leading-snug">{post.title}</h3>
                    <p className="text-paper/60 text-sm leading-relaxed flex-1">{post.excerpt}</p>
                  </div>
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
