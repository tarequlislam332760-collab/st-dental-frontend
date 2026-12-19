import React, { useState, useEffect } from 'react';
import axios from 'axios';
import * as Lucide from 'lucide-react';
import { toWaNumber } from '../utils/contactHelpers';

const API = 'https://st-dental-backend.vercel.app/api';
const FALLBACK_PHONE = '01616484616';

const emptyForm = {
  name: '', phone: '', email: '', department: '', service: '', date: '', time: '', note: '',
};

const Appointment = ({ lang }) => {
  const isBn = lang === 'bn';
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'saved' | 'failed'
  const [contact, setContact] = useState({ whatsapp: '', phone: '' });
  const [services, setServices] = useState({ dental: [], skin: [] });

  useEffect(() => {
    axios.get(`${API}/site-content/contactinfo`)
      .then(res => setContact({ whatsapp: res.data.whatsapp || '', phone: res.data.phone || '' }))
      .catch(() => {});
    axios.get(`${API}/site-content/services`)
      .then(res => {
        const r = res.data;
        const pick = (bn, en) => (isBn ? bn : en) || [];
        setServices({
          dental: pick(r.dentalServicesBn, r.dentalServicesEn).map(s => s.name).filter(Boolean),
          skin: pick(r.skinServicesBn, r.skinServicesEn).map(s => s.name).filter(Boolean),
        });
      })
      .catch(() => {});
  }, [isBn]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value, ...(key === 'department' ? { service: '' } : {}) });

  const serviceOptions =
    form.department === 'Dental Care' ? services.dental :
    form.department === 'Laser Skin Care' ? services.skin : [];

  const today = new Date().toISOString().slice(0, 10);

  const buildMessage = () => {
    const L = isBn
      ? { title: 'নতুন অ্যাপয়েন্টমেন্ট', name: 'নাম', phone: 'ফোন', email: 'ইমেইল', dept: 'বিভাগ', service: 'সেবা', date: 'তারিখ', time: 'সময়', note: 'অতিরিক্ত তথ্য' }
      : { title: 'New Appointment', name: 'Name', phone: 'Phone', email: 'Email', dept: 'Department', service: 'Service', date: 'Date', time: 'Time', note: 'Note' };
    return [
      `*${L.title}*`,
      `${L.name}: ${form.name}`,
      `${L.phone}: ${form.phone}`,
      form.email && `${L.email}: ${form.email}`,
      `${L.dept}: ${form.department}`,
      form.service && `${L.service}: ${form.service}`,
      `${L.date}: ${form.date}`,
      `${L.time}: ${form.time}`,
      form.note && `${L.note}: ${form.note}`,
    ].filter(Boolean).join('\n');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let phoneDigits = String(form.phone || "").replace(/\D/g, "");
    if (phoneDigits.startsWith("880")) phoneDigits = "0" + phoneDigits.slice(3);
    if (!/^01[3-9]\d{8}$/.test(phoneDigits)) {
      alert(isBn ? "সঠিক মোবাইল নম্বর দিন (01XXXXXXXXX)" : "Enter a valid mobile number (01XXXXXXXXX)");
      return;
    }
    if (!form.department) {
      alert(isBn ? 'দয়া করে বিভাগ নির্বাচন করুন' : 'Please select a department');
      return;
    }
    setLoading(true);
    setStatus(null);

    // ব্রাউজারের popup-block এড়াতে ক্লিকের সাথে সাথেই উইন্ডো খুলে রাখা হচ্ছে
    const waWindow = window.open('', '_blank');
    const waUrl = `https://wa.me/${toWaNumber(contact.whatsapp || contact.phone || FALLBACK_PHONE)}?text=${encodeURIComponent(buildMessage())}`;

    try {
      // অ্যাডমিন প্যানেলে সেভ হবে
      await axios.post(`${API}/appointments`, {
        name: form.name,
        phone: form.phone,
        service: form.department,
        appointmentDate: form.date,
        timeSlot: form.time,
        email: form.email,
        serviceDetail: form.service,
        notes: form.note,
      }, { headers: { 'Content-Type': 'application/json' } });
      setStatus('saved');
      setForm(emptyForm);
    } catch (err) {
      console.error('Appointment save error:', err.response?.data || err.message);
      setStatus('failed');
    } finally {
      // সেভ হোক বা না হোক, WhatsApp এ মেসেজ যাবে
      if (waWindow) waWindow.location.href = waUrl;
      else window.location.href = waUrl;
      setLoading(false);
    }
  };

  const inputCls = 'w-full p-4 rounded-2xl bg-black/40 text-white placeholder:text-white/30 border border-white/10 focus:border-[#0891B2] focus:shadow-[0_0_15px_rgba(8,145,178,0.25)] outline-none transition-all';
  const labelCls = 'text-[9px] uppercase tracking-[2px] text-[#22D3EE] font-bold ml-1';

  return (
    <section className="relative pt-28 md:pt-36 pb-20 px-4 overflow-hidden bg-[#0B1220] min-h-screen">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[420px] h-[420px] bg-[#0891B2] opacity-[0.08] blur-[130px] pointer-events-none" />

      <div className="max-w-xl mx-auto relative z-10">
        <div className="bg-[#0F1E2E] p-6 md:p-10 rounded-[32px] border border-[#0891B2]/20 border-t-4 border-t-[#0891B2] shadow-2xl">

          <div className="text-center mb-8">
            <h2 className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-black text-white">
              <Lucide.CalendarCheck className="text-[#22D3EE]" size={28} />
              {isBn ? 'অ্যাপয়েন্টমেন্ট নিন' : 'Make an Appointment'}
            </h2>
            <p className="text-xs text-white/50 mt-3 leading-relaxed">
              {isBn
                ? 'ফর্ম পূরণ করে পাঠালে আপনার সিরিয়াল আমাদের কাছে সেভ হবে এবং WhatsApp এ মেসেজ যাবে।'
                : 'Submit the form and your request is saved with us and sent to us on WhatsApp.'}
            </p>
          </div>

          {status === 'saved' && (
            <div className="mb-5 flex items-start gap-2 rounded-2xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300">
              <Lucide.CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              {isBn ? 'আপনার অ্যাপয়েন্টমেন্ট সেভ হয়েছে। WhatsApp এ মেসেজটি পাঠিয়ে দিন।' : 'Your appointment is saved. Please send the message on WhatsApp.'}
            </div>
          )}
          {status === 'failed' && (
            <div className="mb-5 flex items-start gap-2 rounded-2xl border border-yellow-500/30 bg-yellow-500/10 p-4 text-sm text-yellow-300">
              <Lucide.AlertTriangle size={18} className="mt-0.5 shrink-0" />
              {isBn ? 'সেভ করা যায়নি, তবে WhatsApp এ মেসেজ পাঠিয়ে দিলেই আমরা পেয়ে যাব।' : 'Could not save online, but sending the WhatsApp message will reach us.'}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-2">
              <label className={labelCls}>{isBn ? 'আপনার নাম' : 'Full Name'}</label>
              <input required className={inputCls} value={form.name} onChange={set('name')} placeholder={isBn ? 'নাম লিখুন' : 'Your name'} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className={labelCls}>{isBn ? 'ফোন নম্বর' : 'Phone'}</label>
                <input required type="tel" className={inputCls} value={form.phone} onChange={set('phone')} placeholder="01XXX-XXXXXX" />
              </div>
              <div className="flex flex-col gap-2">
                <label className={labelCls}>{isBn ? 'ইমেইল (ঐচ্ছিক)' : 'Email (optional)'}</label>
                <input type="email" className={inputCls} value={form.email} onChange={set('email')} placeholder="example@mail.com" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className={labelCls}>{isBn ? 'বিভাগ' : 'Department'}</label>
                <select required className={`${inputCls} appearance-none`} value={form.department} onChange={set('department')}>
                  <option value="" disabled>{isBn ? 'বিভাগ নির্বাচন করুন' : 'Select Department'}</option>
                  <option value="Dental Care">{isBn ? 'ডেন্টাল কেয়ার' : 'Dental Care'}</option>
                  <option value="Laser Skin Care">{isBn ? 'লেজার স্কিন কেয়ার' : 'Laser Skin Care'}</option>
                  <option value="Maxillofacial Surgery">{isBn ? 'ম্যাক্সিলোফেসিয়াল সার্জারি' : 'Maxillofacial Surgery'}</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className={labelCls}>{isBn ? 'সেবা (ঐচ্ছিক)' : 'Service (optional)'}</label>
                <select className={`${inputCls} appearance-none`} value={form.service} onChange={set('service')} disabled={!serviceOptions.length}>
                  <option value="">{isBn ? 'সেবা বেছে নিন' : 'Select Service'}</option>
                  {serviceOptions.map((s, i) => <option key={i} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className={labelCls}>{isBn ? 'তারিখ' : 'Preferred Date'}</label>
                <input required type="date" min={today} className={inputCls} value={form.date} onChange={set('date')} />
              </div>
              <div className="flex flex-col gap-2">
                <label className={labelCls}>{isBn ? 'সময়' : 'Preferred Time'}</label>
                <input required type="time" className={inputCls} value={form.time} onChange={set('time')} />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className={labelCls}>{isBn ? 'অতিরিক্ত তথ্য' : 'Additional Queries'}</label>
              <textarea rows={3} className={`${inputCls} resize-none`} value={form.note} onChange={set('note')} placeholder={isBn ? 'আপনার সমস্যা বা প্রশ্ন লিখুন...' : 'Describe your concern...'} />
            </div>

            <button type="submit" disabled={loading}
              className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-[#25D366] text-white font-black uppercase tracking-widest hover:bg-[#1ebe5b] transition-all active:scale-95 shadow-lg shadow-green-500/20 ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}>
              <Lucide.MessageCircle size={20} />
              {loading ? (isBn ? 'অপেক্ষা করুন...' : 'Processing...') : (isBn ? 'WhatsApp এ পাঠান' : 'Send on WhatsApp')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Appointment;