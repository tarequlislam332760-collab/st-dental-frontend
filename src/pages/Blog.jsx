import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, ChevronRight, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const catLabel = (c) => ({ "DENTAL CARE": "Dental Care", "SKIN CARE": "Laser Skin Care", "SURGERY": "Maxillofacial Surgery" }[String(c).toUpperCase()] || c);

const pick = (p, lang) => ({ title: lang === "en" && p.titleEn ? p.titleEn : p.title, content: lang === "en" && p.contentEn ? p.contentEn : p.content });

const Blog = ({ lang }) => {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get('https://st-dental-backend.vercel.app/api/blogs');
        setPosts(res.data);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      }
    };
    fetchPosts();
  }, []);

  const t = {
    bn: {
      categories: ["সব পোস্ট", "ডেন্টাল কেয়ার", "লেজার স্কিন কেয়ার", "ম্যাক্সিলোফেসিয়াল সার্জারি"],
      categoryKeys: ["ALL", "DENTAL CARE", "SKIN CARE", "SURGERY"],
      search: "অনুসন্ধান করুন...",
      details: "বিস্তারিত",
      admin: "অ্যাডমিন",
      noPost: "কোনো পোস্ট পাওয়া যায়নি",
    },
    en: {
      categories: ["ALL POSTS", "DENTAL CARE", "LASER SKIN CARE", "MAXILLOFACIAL SURGERY"],
      categoryKeys: ["ALL", "DENTAL CARE", "SKIN CARE", "SURGERY"],
      search: "Search insights...",
      details: "Details",
      admin: "Admin",
      noPost: "No posts found",
    }
  }[lang] || {
    categories: ["ALL POSTS", "DENTAL CARE", "LASER SKIN CARE", "MAXILLOFACIAL SURGERY"],
    categoryKeys: ["ALL", "DENTAL CARE", "SKIN CARE", "SURGERY"],
    search: "Search insights...",
    details: "Details",
    admin: "Admin",
    noPost: "No posts found",
  };

  const filteredPosts = [...posts].sort((a, b) => new Date(b.publishedAt || b.createdAt) - new Date(a.publishedAt || a.createdAt)).filter(post => {
    const matchesFilter = filter === 'ALL' || post.category?.toUpperCase() === filter;
    const matchesSearch = ((post.title || "") + " " + (post.titleEn || "")).toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const isBn = lang === 'bn';

  return (
    <div className="relative pt-24 min-h-screen bg-[#0B1220] overflow-hidden">
      {/* ভাসমান আভা */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-24 w-[420px] h-[420px] rounded-full bg-[#0891B2]/20 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-40 -right-24 w-[380px] h-[380px] rounded-full bg-[#22D3EE]/10 blur-[120px]"
        animate={{ x: [0, -40, 0], y: [0, 40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* হেডার */}
      <div className="relative max-w-7xl mx-auto px-6 pt-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[10px] text-[#22D3EE] uppercase tracking-[5px] font-black mb-3"
        >
          {isBn ? 'স্বাস্থ্য ও সৌন্দর্য টিপস' : 'Health & Beauty Insights'}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tight"
        >
          {isBn ? 'আমাদের ' : 'Our '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0891B2] to-[#22D3EE]">
            {isBn ? 'ব্লগ' : 'Blog'}
          </span>
        </motion.h1>
      </div>

      {/* ক্যাটাগরি ও সার্চ */}
      <div className="relative max-w-7xl mx-auto px-6 py-10 flex flex-wrap items-center justify-between gap-6">
        <div className="flex gap-8 overflow-x-auto pb-2">
          {t.categories.map((cat, i) => {
            const active = filter === t.categoryKeys[i];
            return (
              <button
                key={cat}
                onClick={() => setFilter(t.categoryKeys[i])}
                className={`relative pb-2 text-[11px] font-bold tracking-widest uppercase transition-colors whitespace-nowrap ${
                  active ? 'text-[#22D3EE]' : 'text-white/40 hover:text-white/80'
                }`}
              >
                {cat}
                {active && (
                  <motion.span
                    layoutId="blog-tab-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#0891B2] to-[#22D3EE]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>
        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder={t.search}
            className="w-full bg-black/30 text-white placeholder:text-white/30 border border-white/10 rounded-full py-2.5 pl-6 pr-12 text-sm outline-none transition-all focus:border-[#0891B2] focus:shadow-[0_0_20px_rgba(8,145,178,0.3)]"
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="absolute right-4 top-3 text-[#22D3EE]/60" size={18} />
        </div>
      </div>

      {/* ব্লগ গ্রিড */}
      <div className="relative max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.length > 0 ? filteredPosts.map((post, i) => (
          <motion.article onClick={() => navigate(`/blog/${post._id}`)}
            key={post._id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            whileHover={{ y: -8 }}
            className="group cursor-pointer flex flex-col overflow-hidden rounded-[28px] bg-[#0F1E2E] border border-[#0891B2]/15 hover:border-[#22D3EE]/40 hover:shadow-[0_20px_60px_-15px_rgba(8,145,178,0.45)] transition-[border-color,box-shadow] duration-500"
          >
            <div className="relative overflow-hidden aspect-[4/3]">
              {post.image ? (
                <img
                  src={post.image}
                  alt={pick(post, lang).title}
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-[900ms] ease-out"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0891B2]/30 to-[#0B1220]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E2E] via-transparent to-transparent opacity-70" />
              {post.category && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0B1220]/70 backdrop-blur border border-[#22D3EE]/30 text-[#22D3EE] text-[9px] font-black uppercase tracking-widest">
                  {catLabel(post.category)}
                </span>
              )}
            </div>

            <div className="flex flex-col flex-1 p-6">
              {(post.publishedAt || post.createdAt) && (
                <p className="flex items-center gap-1.5 text-[10px] text-white/40 uppercase tracking-widest mb-3">
                  <Calendar size={11} className="text-[#22D3EE]/70" />
                  {new Date((post.publishedAt || post.createdAt)).toLocaleDateString(isBn ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </p>
              )}
              <h3 className="text-xl font-bold mb-3 leading-tight text-white group-hover:text-[#22D3EE] transition-colors">
                {pick(post, lang).title}
              </h3>
              <p className="text-white/50 text-sm mb-6 line-clamp-2">{pick(post, lang).content || post.description}</p>

              <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#0891B2] to-[#06B6D4] rounded-full flex items-center justify-center text-white text-[10px] font-black">
                    {(post.author || t.admin).toString().charAt(0).toUpperCase()}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-white/70">{post.author || t.admin}</span>
                </div>
                <span className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-white/70 group-hover:text-[#22D3EE] group-hover:gap-3 transition-all">
                  {t.details} <ChevronRight size={14} className="text-[#22D3EE]" />
                </span>
              </div>
            </div>
          </motion.article>
        )) : (
          <div className="col-span-full text-center text-white/40 py-20 text-sm">{t.noPost}</div>
        )}
      </div>
    </div>
  );
};

export default Blog;
