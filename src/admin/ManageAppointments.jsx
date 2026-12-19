import React, { useState, useEffect } from 'react';
import { Trash2, CheckCircle, Edit, Save, X, Calendar, Clock, Mail, MessageCircle } from 'lucide-react';
import axios from 'axios';

const API = 'https://st-dental-backend.vercel.app/api/appointments';
const DEPARTMENTS = ['Dental Care', 'Laser Skin Care', 'Maxillofacial Surgery'];
const STATUS_STYLE = {
  Pending: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
  Confirmed: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Cancelled: 'bg-red-500/15 text-red-400 border-red-500/30',
};

const waLink = (phone = '', name = '', lang = 'bn') => {
  const d = String(phone).replace(/\D/g, '');
  const num = d.startsWith('880') ? d : d.startsWith('0') ? `88${d}` : d;
  const text = lang === 'bn'
    ? `আসসালামু আলাইকুম ${name}, S.T Laser Dental & Skin Care থেকে বলছি। আপনার অ্যাপয়েন্টমেন্ট সম্পর্কে জানাতে চাই।`
    : `Hello ${name}, this is S.T Laser Dental & Skin Care regarding your appointment.`;
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
};

const ManageAppointments = ({ lang = 'bn' }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(API);
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAppointments(); }, []);

  const handleDelete = async (id) => {
    const msg = lang === 'bn' ? 'আপনি কি এটি ডিলিট করতে চান?' : 'Are you sure you want to delete?';
    if (window.confirm(msg)) {
      try {
        await axios.delete(`${API}/${id}`);
        fetchAppointments();
      } catch (err) {
        alert(lang === 'bn' ? 'ডিলিট করতে ব্যর্থ হয়েছে' : 'Failed to delete');
      }
    }
  };

  const toggleConfirm = async (appt) => {
    const next = appt.status === 'Confirmed' ? 'Pending' : 'Confirmed';
    try {
      await axios.put(`${API}/${appt._id}`, { status: next });
      fetchAppointments();
    } catch (err) {
      alert(lang === 'bn' ? 'স্ট্যাটাস বদলানো যায়নি' : 'Could not update status');
    }
  };

  const startEdit = (appt) => {
    setEditingId(appt._id);
    setEditData({
      name: appt.name || '',
      service: appt.service || '',
      serviceDetail: appt.serviceDetail || '',
      notes: appt.notes || '',
      appointmentDate: appt.appointmentDate || '',
      timeSlot: appt.timeSlot || '',
    });
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`${API}/${id}`, editData);
      setEditingId(null);
      fetchAppointments();
    } catch (err) {
      alert(lang === 'bn' ? 'আপডেট ব্যর্থ হয়েছে' : 'Update failed');
    }
  };

  const t = {
    en: { title: 'Appointment Management', h1: 'Patient Details', h2: 'Schedule Info', h3: 'Action', noData: 'No appointments found.', loading: 'Loading appointments...', confirm: 'Confirm', whatsapp: 'WhatsApp', st: { Pending: 'Pending', Confirmed: 'Confirmed', Cancelled: 'Cancelled' } },
    bn: { title: 'অ্যাপয়েন্টমেন্ট ম্যানেজমেন্ট', h1: 'রোগীর বিবরণ', h2: 'শিডিউল তথ্য', h3: 'অ্যাকশন', noData: 'কোনো অ্যাপয়েন্টমেন্ট পাওয়া যায়নি।', loading: 'অ্যাপয়েন্টমেন্ট লোড হচ্ছে...', confirm: 'নিশ্চিত করুন', whatsapp: 'WhatsApp', st: { Pending: 'অপেক্ষমাণ', Confirmed: 'নিশ্চিত', Cancelled: 'বাতিল' } },
  }[lang] || {};

  const inputCls = 'bg-black/50 border border-cyan-500/30 text-white text-xs p-2 rounded w-full outline-none focus:border-cyan-400';

  return (
    <div className="w-full overflow-hidden">
      <h3 className="text-xl md:text-2xl font-black text-cyan-400 uppercase mb-6 md:mb-8 tracking-tighter italic">{t.title}</h3>

      <div className="bg-[#111111] rounded-[24px] md:rounded-3xl overflow-hidden border border-cyan-500/10">
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[650px]">
            <thead className="bg-cyan-500/10 text-cyan-400 text-[10px] md:text-xs uppercase tracking-widest font-bold">
              <tr>
                <th className="p-4 md:p-6">{t.h1}</th>
                <th className="p-4 md:p-6">{t.h2}</th>
                <th className="p-4 md:p-6 text-center">{t.h3}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr><td colSpan="3" className="p-10 text-center text-gray-500 animate-pulse">{t.loading}</td></tr>
              ) : appointments.length === 0 ? (
                <tr><td colSpan="3" className="p-10 text-center text-gray-500">{t.noData}</td></tr>
              ) : appointments.map((appt) => {
                const editing = editingId === appt._id;
                const status = appt.status || 'Pending';
                return (
                  <tr key={appt._id} className="hover:bg-white/[0.02] transition-colors align-top">
                    {/* Patient */}
                    <td className="p-4 md:p-6">
                      {editing ? (
                        <input className={inputCls} value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} />
                      ) : (
                        <div className="flex flex-col gap-1">
                          <span className="font-bold text-gray-200">{appt.name}</span>
                          <span className="text-[11px] text-gray-400 tracking-wide">{appt.phone || 'No Phone'}</span>
                          {appt.email && (
                            <span className="flex items-center gap-1 text-[10px] text-gray-500 break-all"><Mail size={10} /> {appt.email}</span>
                          )}
                        </div>
                      )}
                    </td>

                    {/* Schedule */}
                    <td className="p-4 md:p-6">
                      {editing ? (
                        <div className="flex flex-col gap-2">
                          <select className={inputCls} value={editData.service} onChange={(e) => setEditData({ ...editData, service: e.target.value })}>
                            {(DEPARTMENTS.includes(editData.service) ? DEPARTMENTS : [editData.service, ...DEPARTMENTS]).map((d) => (
                              <option key={d} value={d}>{d}</option>
                            ))}
                          </select>
                          <input className={inputCls} placeholder="Service" value={editData.serviceDetail} onChange={(e) => setEditData({ ...editData, serviceDetail: e.target.value })} />
                          <input type="date" className={inputCls} value={editData.appointmentDate} onChange={(e) => setEditData({ ...editData, appointmentDate: e.target.value })} />
                          <input type="time" className={inputCls} value={editData.timeSlot} onChange={(e) => setEditData({ ...editData, timeSlot: e.target.value })} />
                          <textarea rows="2" className={inputCls} placeholder="Notes" value={editData.notes} onChange={(e) => setEditData({ ...editData, notes: e.target.value })} />
                        </div>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-cyan-400 text-xs font-bold uppercase">{appt.service}</span>
                            <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border ${STATUS_STYLE[status] || STATUS_STYLE.Pending}`}>
                              {t.st?.[status] || status}
                            </span>
                          </div>
                          {appt.serviceDetail && <span className="text-xs text-gray-300">{appt.serviceDetail}</span>}
                          <div className="flex items-center gap-3 text-[10px] text-gray-500 uppercase font-medium">
                            <span className="flex items-center gap-1"><Calendar size={10} /> {appt.appointmentDate || 'N/A'}</span>
                            <span className="flex items-center gap-1"><Clock size={10} /> {appt.timeSlot || 'N/A'}</span>
                          </div>
                          {appt.notes && <p className="text-[11px] text-gray-400 italic max-w-xs break-words">“{appt.notes}”</p>}
                        </div>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="p-4 md:p-6">
                      <div className="flex justify-center gap-2 flex-wrap">
                        {editing ? (
                          <>
                            <button onClick={() => handleSave(appt._id)} className="p-2 bg-cyan-500/10 text-cyan-400 rounded-lg hover:bg-cyan-500 hover:text-white transition-all"><Save size={16} /></button>
                            <button onClick={() => setEditingId(null)} className="p-2 bg-gray-500/10 text-gray-400 rounded-lg hover:bg-gray-500 hover:text-white transition-all"><X size={16} /></button>
                          </>
                        ) : (
                          <>
                            <button title={t.confirm} onClick={() => toggleConfirm(appt)} className={`p-2 rounded-lg transition-all ${status === 'Confirmed' ? 'bg-emerald-500 text-white' : 'bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-white'}`}><CheckCircle size={16} /></button>
                            <a title={t.whatsapp} href={waLink(appt.phone, appt.name, lang)} target="_blank" rel="noreferrer" className="p-2 bg-green-500/10 text-green-400 rounded-lg hover:bg-green-500 hover:text-white transition-all"><MessageCircle size={16} /></a>
                            <button onClick={() => startEdit(appt)} className="p-2 bg-sky-500/10 text-sky-400 rounded-lg hover:bg-sky-500 hover:text-white transition-all"><Edit size={16} /></button>
                            <button onClick={() => handleDelete(appt._id)} className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"><Trash2 size={16} /></button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageAppointments;
