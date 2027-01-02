import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, User, Link2, CalendarCheck, MessageCircle } from 'lucide-react';

const API = 'https://st-dental-backend.vercel.app/api/blogs';

const catLabel = (c) => ({ "DENTAL CARE": "Dental Care", "SKIN CARE": "Laser Skin Care", "SURGERY": "Maxillofacial Surgery" }[String(c).toUpperCase()] || c);

const pick = (p, lang) => ({ title: lang === "en" && p.titleEn ? p.titleEn : p.title, content: lang === "en" && p.contentEn ? p.contentEn : p.content });

const BlogPost = ({ lang }) => {
  const { id } = useParams();
  const isBn = lang === 'bn';
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    axios.get(API)
      .then((r) => setPosts(Array.isArray(r.data) ? r.data : []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  const post = posts.find((p) => p._id === id);
  const related = post ? posts.filter((p) => p._id !== id && p.category === post.category).slice(0, 3) : [];
  const url = typeof window !== 'undefined' ? window.location.href : '';
  const body = pick(post || {}, lang).content || post?.body || post?.description || '';
  useEffect(() => {
    if (!post) return;
    const t = pick(post, lang).title || '';
    const text = (body || '').replace(/\s+/g, ' ').trim();
    const desc = text.length > 155 ? text.slice(0, 152) + '...' : text;
    const prevTitle = document.title;
    let m = document.querySelector('meta[name="description"]');
    const created = !m;
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); }
    const prevDesc = m.content;
    document.title = t + ' | S.T Laser Dental & Skin Care';
    if (desc) m.content = desc;
    return () => { document.title = prevTitle; if (created) m.remove(); else m.content = prevDesc; };
  }, [post, lang, body]);
  const date = (post?.publishedAt || post?.createdAt)
    ? new Date((post.publishedAt || post.createdAt)).toLocaleDateString(isBn ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : null;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) { /* ignore */ }
  };

  const wrap = 'relative pt-28 pb-24 min-h-screen bg-[#0B1220] overflow-hidden';

  if (loading) {
    return (
      <div className={wrap}>
        <div className="max-w-3xl mx-auto px-6 animate-pulse space-y-6">
          <div className="h-8 w-40 rounded bg-white/5" />
          <div className="h-12 w-full rounded bg-white/5" />
          <div className="aspect-video rounded-3xl bg-white/5" />
          <div className="h-4 w-full rounded bg-white/5" />
          <div className="h-4 w-5/6 rounded bg-white/5" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className={wrap}>
        <div className="max-w-xl mx-auto px-6 text-center text-white">
          <p className="text-white/50 mb-6">{isBn ? 'পোস্টটি পাওয়া যায়নি।' : 'Post not found.'}</p>
          <Link to="/blog" className="inline-flex items-center gap-2 text-[#22D3EE] font-bold">
            <ArrowLeft size={16} /> {isBn ? 'ব্লগে ফিরুন' : 'Back to blog'}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={wrap}>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-[#0891B2]/20 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <article className="relative max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <Link to="/blog" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-white/50 hover:text-[#22D3EE] transition-colors mb-8">
            <ArrowLeft size={14} /> {isBn ? 'সব পোস্ট' : 'All posts'}
          </Link>

          {post.category && (
            <span className="inline-block px-3 py-1 rounded-full bg-[#0891B2]/15 border border-[#22D3EE]/30 text-[#22D3EE] text-[10px] font-black uppercase tracking-widest mb-5">
              {catLabel(post.category)}
            </span>
          )}
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-6">{pick(post, lang).title}</h1>

          <div className="flex flex-wrap items-center gap-5 text-[11px] uppercase tracking-widest text-white/50 mb-8">
            <span className="flex items-center gap-2"><User size={13} className="text-[#22D3EE]" /> {post.author || (isBn ? 'অ্যাডমিন' : 'Admin')}</span>
            {date && <span className="flex items-center gap-2"><Calendar size={13} className="text-[#22D3EE]" /> {date}</span>}
          </div>
        </motion.div>

        {post.image && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl overflow-hidden border border-[#0891B2]/20 shadow-[0_20px_60px_-20px_rgba(8,145,178,0.5)] mb-10"
          >
            <img src={post.image} alt={pick(post, lang).title} className="w-full aspect-video object-cover" />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-5 text-white/70 text-base md:text-lg leading-relaxed"
        >
          {String(body).split(/\n+/).filter(Boolean).map((para, i) => <p key={i}>{para}</p>)}
        </motion.div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
          <span className="text-[10px] uppercase tracking-widest text-white/40 mr-2">{isBn ? 'শেয়ার করুন' : 'Share'}</span>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(pick(post, lang).title + ' ' + url)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-400 text-xs font-bold hover:bg-green-500 hover:text-white transition-all"
          >
            <MessageCircle size={14} /> WhatsApp
          </a>
          <button
            onClick={copyLink}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0891B2]/10 text-[#22D3EE] text-xs font-bold hover:bg-[#0891B2] hover:text-white transition-all"
          >
            <Link2 size={14} /> {copied ? (isBn ? 'কপি হয়েছে' : 'Copied') : (isBn ? 'লিংক কপি' : 'Copy link')}
          </button>
        </div>

        <div className="mt-12 rounded-[28px] p-8 bg-gradient-to-br from-[#0891B2]/20 to-[#0F1E2E] border border-[#0891B2]/30 text-center">
          <h3 className="text-2xl font-black text-white mb-2">{isBn ? 'পরামর্শ নিতে চান?' : 'Need a consultation?'}</h3>
          <p className="text-white/50 text-sm mb-6">
            {isBn ? 'আজই অ্যাপয়েন্টমেন্ট নিন, আমরা আপনাকে WhatsApp এ জানিয়ে দেব।' : 'Book an appointment today and we will confirm on WhatsApp.'}
          </p>
          <Link
            to="/appointment"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#0891B2] to-[#06B6D4] text-white text-sm font-black uppercase tracking-wider hover:shadow-[0_10px_30px_-5px_rgba(8,145,178,0.6)] transition-shadow"
          >
            <CalendarCheck size={16} /> {isBn ? 'অ্যাপয়েন্টমেন্ট নিন' : 'Book Appointment'}
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h3 className="text-[11px] uppercase tracking-[4px] font-black text-[#22D3EE] mb-6">{isBn ? 'আরও পড়ুন' : 'Related posts'}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((p) => (
                <Link
                  key={p._id}
                  to={`/blog/${p._id}`}
                  className="group rounded-2xl overflow-hidden bg-[#0F1E2E] border border-[#0891B2]/15 hover:border-[#22D3EE]/40 transition-colors"
                >
                  {p.image && (
                    <img src={p.image} alt={pick(p, lang).title} className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500" />
                  )}
                  <p className="p-4 text-sm font-bold text-white group-hover:text-[#22D3EE] transition-colors line-clamp-2">{pick(p, lang).title}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
};

export default BlogPost;
