import { CLINIC_EMBED_URL, CLINIC_MAP_URL, FACEBOOK_URL } from '../utils/contactHelpers';
import React, { useState, useEffect } from 'react';
import * as Lucide from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { toWaNumber, getMapHref } from '../utils/contactHelpers';

const API_CONTENT = 'https://st-dental-backend.vercel.app/api/site-content/contactinfo';
const API_SUBMIT = 'https://st-dental-backend.vercel.app/api/contact';

const FacebookIcon = ({ size = 24, color }) => (<svg viewBox="0 0 24 24" width={size} height={size} fill={color || "currentColor"}><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>);

const Contact = ({ lang }) => {
  const isBn = lang === 'bn';
  const [info, setInfo] = useState({
    phone: '01616484616', address: 'Moulvibazar, Sylhet', whatsapp: '', mapLink: '', email: '', workTime: '',
  });
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    axios.get(API_CONTENT).then(res => {
      const r = res.data;
      setInfo({
        phone: r.phone || '01616484616',
        address: r.address || 'Moulvibazar, Sylhet',
        whatsapp: r.whatsapp || '',
        mapLink: r.mapLink || '',
        email: r.email || '',
        workTime: r.workTime || '',
      });
    }).catch(() => {});
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);
    try {
      const res = await axios.post(API_SUBMIT, formData);
      if (res.data.success) {
        setSent(true);
        setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
      }
    } catch {
      alert(isBn ? 'দুঃখিত, পুনরায় চেষ্টা করুন।' : 'Sorry, please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputCls = 'w-full p-4 rounded-2xl bg-black/40 text-white placeholder:text-white/30 border border-white/10 focus:border-[#0891B2] outline-none transition-all';
  const mapSrc = CLINIC_EMBED_URL;

  const rows = [
    { icon: 'Phone', label: isBn ? 'ফোন' : 'Phone', value: info.phone, href: `tel:${info.phone}` },
    info.whatsapp && { icon: 'MessageCircle', label: 'WhatsApp', color: '#25D366', value: info.whatsapp, href: `https://wa.me/${toWaNumber(info.whatsapp)}` },
    info.email && { icon: 'Mail', label: isBn ? 'ইমেইল' : 'Email', value: info.email, href: `mailto:${info.email}` },
    { icon: 'MapPin', label: isBn ? 'ঠিকানা' : 'Address', color: '#EA4335', value: info.address, href: CLINIC_MAP_URL },
    { icon: 'Facebook', label: 'Facebook', color: '#1877F2', value: isBn ? 'আমাদের ফেসবুক পেজ' : 'Our Facebook Page', href: FACEBOOK_URL },
  ].filter(Boolean);

  return (
    <section className="min-h-screen bg-[#0B1220] pt-28 pb-20 px-4">
      <div className="max-w-6xl mx-auto">

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <p className="text-[10px] text-[#22D3EE] uppercase tracking-[5px] font-black mb-3">
            {isBn ? 'যোগাযোগ' : 'Contact'}
          </p>
          <h2 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tight">
            {isBn ? 'আমাদের সাথে ' : 'Get In '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0891B2] to-[#22D3EE]">
              {isBn ? 'কথা বলুন' : 'Touch'}
            </span>
          </h2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            {isBn
              ? 'দাঁত বা ত্বকের যেকোনো সমস্যায় আজই যোগাযোগ করুন। সিরিয়াল বুকিং দিতে কল করুন।'
              : 'Contact us today for any dental or skin concern. Call to book your appointment.'}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">

          {/* বার্তা পাঠানোর ফর্ম + ম্যাপ */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="space-y-6">
            <div className="bg-[#0F1E2E] rounded-[32px] p-6 md:p-8 border border-[#0891B2]/20 border-t-4 border-t-[#0891B2]">
              <h3 className="text-2xl font-black text-white mb-6">{isBn ? 'বার্তা পাঠান' : 'Send us a Message'}</h3>

              {sent && (
                <div className="mb-4 flex items-center gap-2 rounded-2xl border border-green-500/30 bg-green-500/10 p-3 text-sm text-green-300">
                  <Lucide.CheckCircle2 size={16} />
                  {isBn ? 'ধন্যবাদ! আপনার বার্তা পাঠানো হয়েছে।' : 'Thank you! Your message has been sent.'}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input name="name" required value={formData.name} onChange={handleChange} className={inputCls}
                    placeholder={isBn ? 'আপনার নাম' : 'Name'} />
                  <input name="email" type="email" required value={formData.email} onChange={handleChange} className={inputCls}
                    placeholder={isBn ? 'ইমেইল' : 'Email'} />
                </div>
                <textarea name="message" required rows={4} value={formData.message} onChange={handleChange}
                  className={`${inputCls} resize-none`} placeholder={isBn ? 'আপনার বার্তা লিখুন...' : 'Message'} />
                <button type="submit" disabled={loading}
                  className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-[#0891B2] to-[#06B6D4] text-white font-black uppercase tracking-widest hover:opacity-90 transition-all active:scale-95 ${loading ? 'opacity-60' : ''}`}>
                  {loading ? (isBn ? 'পাঠানো হচ্ছে...' : 'Sending...') : (isBn ? 'পাঠান' : 'Submit')}
                  {!loading && <Lucide.Send size={18} />}
                </button>
              </form>
            </div>

            <div className="rounded-[32px] overflow-hidden border border-[#0891B2]/20 h-72">
              <iframe title="map" src={mapSrc} className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </motion.div>

          {/* যোগাযোগের তথ্য */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className="bg-[#0F1E2E] rounded-[32px] p-6 md:p-8 border border-[#0891B2]/20 space-y-6 h-fit">
            {rows.map((r, i) => {
              const Icon = r.icon === 'Facebook' ? FacebookIcon : (Lucide[r.icon] || Lucide.HelpCircle);
              return (
                <a key={i} href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                  className="flex items-center gap-5 group">
                  <div className="w-14 h-14 shrink-0 bg-[#0891B2]/10 border border-[#0891B2]/30 rounded-2xl flex items-center justify-center text-[#22D3EE] group-hover:bg-[#0891B2] group-hover:text-white transition-all">
                    <Icon size={24} color={r.color} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase font-bold text-[#22D3EE] tracking-widest">{r.label}</p>
                    <p className="text-lg font-bold text-white break-words">{r.value}</p>
                  </div>
                </a>
              );
            })}

            {info.workTime && (
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 shrink-0 bg-[#0891B2]/10 border border-[#0891B2]/30 rounded-2xl flex items-center justify-center text-[#22D3EE]">
                  <Lucide.Clock size={24} />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#22D3EE] tracking-widest">{isBn ? 'সময়সূচী' : 'Work Time'}</p>
                  <p className="text-lg font-bold text-white whitespace-pre-line">{info.workTime}</p>
                </div>
              </div>
            )}

            <a href="/appointment"
              className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-[#25D366] text-white font-black uppercase tracking-widest hover:bg-[#1ebe5b] transition-all">
              <Lucide.CalendarCheck size={18} />
              {isBn ? 'অ্যাপয়েন্টমেন্ট নিন' : 'Book Appointment'}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;