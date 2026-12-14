import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import { getUser } from "../lib/auth";
import Toast from "../components/Toast";
import Button from "../components/Button";
import Input from "../components/Input";
import { ArrowLeft, Shield, Mail, Calendar, UserPlus } from "lucide-react";

function Modal({ open, title, children, onClose }){
  if(!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-full max-w-lg rounded-panel glass overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="text-lg font-semibold flex items-center gap-2"><UserPlus size={18}/> {title}</div>
          <button onClick={onClose} className="text-slate-300 hover:text-white">✕</button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

export default function AdminList() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  
  const [openModal, setOpenModal] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [adding, setAdding] = useState(false);
  
  const notify = (title, message) => { 
    setToast({ title, message }); 
    setTimeout(() => setToast(null), 3200); 
  };
  const nav = useNavigate();
  const user = getUser();
  
  useEffect(() => {
    if (user?.role !== "admin") {
      nav("/"); 
      return;
    }
    fetchAdmins();
  }, [user, nav]);

  const fetchAdmins = async () => {
    try {
      setLoading(true);
      const res = await api.get("/users/admins");
      setAdmins(res.data);
    } catch (err) {
      notify("Error", err?.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    try {
      setAdding(true);
      await api.post("/users/admins", form);
      notify("Success", "Administrator added successfully.");
      setOpenModal(false);
      setForm({ name: "", email: "", password: "" });
      fetchAdmins();
    } catch(err) {
      notify("Error", err?.response?.data?.message || err.message);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="min-h-screen p-4 py-10">
      <div className="max-w-6xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white mb-6 transition-colors font-medium">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <div className="flex items-start md:items-center justify-between mb-10 flex-col md:flex-row gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight inline-flex items-center gap-3">
              <Shield className="text-emerald-400" size={32} />
              Admin Personnel
            </h1>
            <p className="text-slate-300 mt-2 text-lg">Manage and view all system administrators.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={fetchAdmins}>Refresh List</Button>
            <Button onClick={() => setOpenModal(true)}><UserPlus size={18}/> Add Admin</Button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-400"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {admins.map((admin) => (
              <div key={admin._id} className="relative rounded-panel glass p-6 border border-white/10 hover:border-emerald-500/40 transition-all hover:-translate-y-1 shadow-lg group">
                <div className="absolute top-0 right-0 mt-6 mr-6 opacity-0 group-hover:opacity-10 transition-opacity">
                  <Shield className="text-emerald-300" size={64} />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 flex items-center justify-center text-2xl font-extrabold text-white shadow-lg shrink-0">
                    {admin.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white leading-tight">{admin.name}</h3>
                    <div className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 inline-block mt-1.5">
                      {admin.role}
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3 pt-4 border-t border-white/10 relative z-10">
                  <div className="flex items-center gap-3 text-sm text-slate-300 font-medium tracking-wide">
                    <Mail size={16} className="text-emerald-400" />
                    <span className="truncate">{admin.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-300 font-medium tracking-wide">
                    <Calendar size={16} className="text-emerald-400" />
                    <span>Joined {new Date(admin.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
            
            {admins.length === 0 && (
              <div className="col-span-full py-10 text-center text-slate-400 font-medium">
                No administrators found.
              </div>
            )}
          </div>
        )}

        <Modal open={openModal} title="Add New Administrator" onClose={() => setOpenModal(false)}>
          <form onSubmit={handleAddAdmin} className="grid gap-4 mt-2">
             <div className="text-sm text-slate-300 mb-2">Provide the details to register a new admin. If the user already exists, they will be promoted.</div>
             <Input label="Full Name" required placeholder="e.g. Jane Doe" value={form.name} onChange={(e) => setForm(f => ({...f, name: e.target.value}))} />
             <Input label="Email" type="email" required placeholder="jane@example.com" value={form.email} onChange={(e) => setForm(f => ({...f, email: e.target.value}))} />
             <Input label="Temporary Password" type="password" required placeholder="Set a strong password..." value={form.password} onChange={(e) => setForm(f => ({...f, password: e.target.value}))} />
             
             <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-white/10">
                <Button type="button" variant="secondary" onClick={() => setOpenModal(false)}>Cancel</Button>
                <Button type="submit" disabled={adding}>{adding ? "Saving..." : "Create Admin"}</Button>
             </div>
          </form>
        </Modal>
      </div>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
