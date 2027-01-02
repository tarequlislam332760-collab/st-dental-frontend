import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Lucide from 'lucide-react';
import { SERVICE_PAGES } from '../data/servicePages';

const WA = 'https://wa.me/8801616484616';

const Ico = ({ name, size = 20, className = '' }) => {
  const I = Lucide[name] || Lucide.HelpCircle;
  return <I size={size} className={className} />;
};

const t = (lang, bn, en) => (lang === 'bn' ? bn : en);

const ServicePage = ({ lang }) => {
  const { slug } = useParams();
  const page = SERVICE_PAGES.find(p => p.slug === slug);
  const [open, setOpen] = useState(0);
  const c = page ? page[lang === 'bn' ? 'bn' : 'en'] : null;

  useEffect(() => {
    if (!c) return;
    const prevTitle = document.title;
    let m = document.querySelector('meta[name="description"]');
    const created = !m;
    if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); }
    const prevDesc = m.content;
    document.title = `${c.title} | S.T Laser Dental & Skin Care`;
    m.content = c.meta;
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
      if (created) m.remove(); else m.content = prevDesc;
    };
  }, [slug, lang]); // eslint-disable-line

  if (!page) {
    return (
      <div className="min-h-screen pt-40 pb-20 bg-[#0B1220] text-white text-center px-6">
        <h1 className="text-3xl font-black mb-4">{t(lang, 'পেজটি পাওয়া যায়নি', 'Page not found')}</h1>
        <Link to="/services" className="text-[#22D3EE] underline">{t(lang, 'সব সেবা দেখুন', 'View all services')}</Link>
      </div>
    );
  }

  const related = SERVICE_PAGES.filter(p => p.slug !== slug && p.group === page.group).slice(0, 3);
  const fade = { initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };

  return (
    <div className="bg-[#0B1220] text-white font-sans overflow-hidden">
      {/* HERO */}
      <section className="relative pt-36 pb-20 px-6 lg:px-12">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#0891B2]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Link to="/services" className="text-[#22D3EE] text-sm font-bold tracking-widest uppercase inline-flex items-center gap-2 mb-8">
            <Ico name="ArrowLeft" size={16} /> {t(lang, 'সব সেবা', 'All services')}
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="w-16 h-16 rounded-2xl bg-[#0891B2]/15 border border-[#0891B2]/30 flex items-center justify-center mb-6">
              <Ico name={page.icon} size={30} className="text-[#22D3EE]" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-black leading-tight mb-4">{c.title}</h1>
            <p className="text-[#22D3EE] text-lg font-medium mb-6">{c.short}</p>
            <p className="text-gray-300 text-lg leading-relaxed mb-10">{c.intro}</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/appointment">
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-[#0891B2] to-[#06B6D4] px-8 py-4 rounded-full font-black uppercase tracking-widest text-sm">
                  {t(lang, 'অ্যাপয়েন্টমেন্ট নিন', 'Book Appointment')}
                </motion.button>
              </Link>
              <a href={WA} target="_blank" rel="noreferrer">
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  className="border border-[#25D366]/60 text-[#25D366] px-8 py-4 rounded-full font-black uppercase tracking-widest text-sm inline-flex items-center gap-2">
                  <Ico name="MessageCircle" size={18} /> WhatsApp
                </motion.button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOR WHO */}
      <section className="px-6 lg:px-12 pb-16">
        <motion.div {...fade} className="max-w-4xl mx-auto bg-[#0F1E2E] border border-[#0891B2]/20 rounded-[32px] p-8 lg:p-10">
          <h2 className="text-2xl font-black mb-6">{t(lang, 'কাদের জন্য?', 'Who is it for?')}</h2>
          <ul className="space-y-4">
            {c.forWho.map((x, i) => (
              <li key={i} className="flex gap-3 text-gray-300">
                <Ico name="Check" size={20} className="text-[#22D3EE] shrink-0 mt-1" /> <span>{x}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* STEPS */}
      <section className="px-6 lg:px-12 pb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black mb-8">{t(lang, 'কীভাবে হয়?', 'How it works')}</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {c.steps.map((s, i) => (
              <motion.div key={i} {...fade} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-[#0F1E2E] border border-[#0891B2]/20 rounded-3xl p-6 hover:border-[#0891B2]/50 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0891B2] to-[#22D3EE] flex items-center justify-center font-black mb-4">{i + 1}</div>
                <p className="text-gray-300 leading-relaxed">{s}</p>
              </motion.div>
            ))}
          </div>
          <p className="mt-6 text-sm text-gray-400 border-l-4 border-[#0891B2] pl-4">{c.note}</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 lg:px-12 pb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-black mb-8">{t(lang, 'সচরাচর জিজ্ঞাসা', 'FAQ')}</h2>
          <div className="space-y-3">
            {c.faq.map((f, i) => (
              <div key={i} className="bg-[#0F1E2E] border border-[#0891B2]/20 rounded-2xl overflow-hidden">
                <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex justify-between items-center gap-4 text-left p-5 font-bold">
                  <span>{f.q}</span>
                  <Ico name="ChevronDown" size={20} className={`text-[#22D3EE] shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
                </button>
                {open === i && <p className="px-5 pb-5 text-gray-300 leading-relaxed">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="px-6 lg:px-12 pb-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-black mb-6">{t(lang, 'আরও সেবা', 'Related services')}</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {related.map(r => (
                <Link key={r.slug} to={`/service/${r.slug}`}
                  className="bg-[#0F1E2E] border border-[#0891B2]/20 rounded-2xl p-5 hover:border-[#22D3EE]/60 transition-colors">
                  <Ico name={r.icon} size={22} className="text-[#22D3EE] mb-3" />
                  <p className="font-bold text-sm leading-snug">{r[lang === 'bn' ? 'bn' : 'en'].title}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FINAL CTA */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#0891B2]/20 to-[#0F1E2E] border border-[#0891B2]/30 rounded-[40px] p-10">
          <h2 className="text-2xl lg:text-3xl font-black mb-3">{t(lang, 'আজই পরামর্শ নিন', 'Get a consultation today')}</h2>
          <p className="text-gray-300 mb-6">{t(lang, 'সরাসরি কল করুন: 01616484616', 'Call directly: 01616484616')}</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:01616484616" className="bg-white text-[#0B1220] px-8 py-3 rounded-full font-black text-sm inline-flex items-center gap-2"><Ico name="Phone" size={16} /> {t(lang, 'কল করুন', 'Call now')}</a>
            <Link to="/appointment" className="bg-gradient-to-r from-[#0891B2] to-[#06B6D4] px-8 py-3 rounded-full font-black text-sm">{t(lang, 'অ্যাপয়েন্টমেন্ট', 'Appointment')}</Link>
          </div>
          <p className="text-xs text-gray-500 mt-6">{t(lang, 'ফলাফল ব্যক্তিভেদে ভিন্ন হতে পারে। চিকিৎসকের পরামর্শ অনুযায়ী চিকিৎসা নিন।', 'Results vary per person. Please follow your doctor\'s advice.')}</p>
        </div>
      </section>
    </div>
  );
};

export default ServicePage;
