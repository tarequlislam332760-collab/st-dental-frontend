import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Lucide from 'lucide-react';
import { SERVICE_PAGES } from '../data/servicePages';

const Ico = ({ name, size = 24, className = '' }) => {
  const I = Lucide[name] || Lucide.HelpCircle;
  return <I size={size} className={className} />;
};

const ServiceLinks = ({ lang }) => {
  const isBn = lang === 'bn';
  return (
    <section className="py-20 px-6 lg:px-12 bg-[#0B1220]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-[10px] text-cyan-400 uppercase tracking-[5px] font-black mb-3">
            {isBn ? 'বিশেষ সেবা' : 'Featured Services'}
          </p>
          <h2 className="text-3xl lg:text-5xl font-black text-white">
            {isBn ? 'জনপ্রিয় চিকিৎসা' : 'Popular Treatments'}
          </h2>
          <div className="w-16 h-0.5 bg-cyan-400 mx-auto mt-5" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_PAGES.map((p, i) => {
            const c = p[isBn ? 'bn' : 'en'];
            return (
              <motion.div key={p.slug}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}>
                <Link to={`/service/${p.slug}`}
                  className="group block h-full bg-[#0F1E2E] border border-[#0891B2]/20 rounded-3xl p-7 hover:border-[#22D3EE]/60 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(8,145,178,0.2)] transition-all duration-300">
                  <div className="w-14 h-14 rounded-2xl bg-[#0891B2]/15 border border-[#0891B2]/30 flex items-center justify-center mb-5 group-hover:bg-[#0891B2]/30 transition-colors">
                    <Ico name={p.icon} className="text-[#22D3EE]" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-black text-cyan-400/70">
                    {p.group === 'dental' ? (isBn ? 'ডেন্টাল' : 'Dental') : (isBn ? 'স্কিন কেয়ার' : 'Skin Care')}
                  </span>
                  <h3 className="text-white font-black text-lg leading-snug mt-1 mb-2">{c.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">{c.short}</p>
                  <span className="inline-flex items-center gap-2 text-[#22D3EE] text-xs font-black uppercase tracking-widest">
                    {isBn ? 'বিস্তারিত দেখুন' : 'Learn more'} <Lucide.ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceLinks;
