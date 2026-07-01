import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Reveal from '../components/Reveal';
import MotionButton from '../components/MotionButton';
import { getPostBySlug, POSTS } from '../data/posts';
import NotFound from './NotFound';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) return <NotFound />;

  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-ink">
      <Navbar />

      <article className="px-6 pt-8 pb-16 max-w-3xl mx-auto">
        <Link to="/inspiration" className="text-paper/50 text-sm hover:text-paper transition-colors mb-6 inline-block">
          ← All inspiration
        </Link>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <span className="font-mono text-[11px] uppercase tracking-wide text-gold">{post.tag} · {post.readTime}</span>
          <h1 className="font-display text-3xl sm:text-4xl text-paper mt-3 mb-6 leading-tight">{post.title}</h1>
        </motion.div>

        <motion.img
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          src={post.cover}
          alt={post.title}
          className="w-full h-72 sm:h-96 object-cover rounded-2xl border border-white/10 mb-8"
        />

        <Reveal>
          <p className="text-paper/80 text-lg leading-relaxed mb-5">{post.excerpt}</p>
          <p className="text-paper/60 leading-relaxed mb-5">
            This is sample inspiration content for the RoomAI blog \u2014 in a full launch, each post would
            include real before/after examples generated in RoomAI, styling tips specific to the tag above,
            and links to try that exact style on your own room.
          </p>
          <p className="text-paper/60 leading-relaxed">
            Want to see this style applied to your own space instead of reading about it? Upload a photo
            and RoomAI will generate it for you in under a minute.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <MotionButton as={Link} to="/signup" className="inline-block px-7 py-3 rounded-full bg-emerald text-paper font-medium">
            Try this style free
          </MotionButton>
        </Reveal>
      </article>

      <section className="px-6 pb-16 max-w-6xl mx-auto border-t border-white/5 pt-12">
        <Reveal>
          <h2 className="font-display text-xl text-paper mb-6">More inspiration</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {related.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <Link to={`/inspiration/${p.slug}`} className="block group">
                <div className="rounded-xl overflow-hidden border border-white/10 relative">
                  <img src={p.cover} alt={p.title} className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 to-transparent" />
                  <p className="absolute bottom-3 left-3 right-3 text-paper text-sm font-medium leading-snug">{p.title}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
