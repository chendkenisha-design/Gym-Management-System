import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../lib/api";
import { setToken } from "../lib/auth";
import Input from "../components/Input";
import Button from "../components/Button";
import Select from "../components/Select";

export default function Signup() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [heightCm, setHeightCm] = useState(170);
  const [weightKg, setWeightKg] = useState(70);
  const [goal, setGoal] = useState("");
  const [planType, setPlanType] = useState("Monthly");
  const [trainer, setTrainer] = useState("Trainer A");
  
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      setLoading(true);
      const res = await api.post("/auth/signup", { 
        name, email, password, heightCm, weightKg, goal, planType, trainer 
      });
      setToken(res.data.token);
      nav("/", { replace: true });
    } catch (error) {
      const msg = error?.response?.data?.message || error.message;
      setErr(error.code === "ERR_NETWORK" ? "Cannot connect to server. Is the backend running?" : msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="w-full max-w-2xl mx-auto rounded-panel glass p-6 md:p-10">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Registration Form</h1>
        <p className="text-slate-300 mt-3 text-lg">Sign up securely and complete your member profile for instant AI workout creation!</p>

        {err ? <div className="mt-4 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">{err}</div> : null}

        <form onSubmit={submit} className="mt-8">
          <div className="grid md:grid-cols-2 gap-5 mb-5">
            <Input label="Full Name" required value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input label="Password" required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 8 chars" className="md:col-span-2" />
          </div>
          
          <div className="border border-white/10 bg-slate-950/30 rounded-2xl p-5 md:p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">Fitness Profile</h2>
            <div className="grid md:grid-cols-2 gap-5">
              <Input label="Height (cm)" type="number" required value={heightCm} onChange={(e) => setHeightCm(Number(e.target.value))} />
              <Input label="Weight (kg)" type="number" required value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} />
              <Input label="Primary Goal" required placeholder="e.g. Fat loss, Muscle gain" value={goal} onChange={(e) => setGoal(e.target.value)} className="md:col-span-2" />
            </div>
          </div>

          <div className="border border-white/10 bg-slate-950/30 rounded-2xl p-5 md:p-6 mb-8">
            <h2 className="text-xl font-bold mb-4">Membership Details</h2>
            <div className="grid md:grid-cols-2 gap-5">
              <Select label="Plan Type" value={planType} onChange={(e) => setPlanType(e.target.value)}>
                <option value="Monthly">Monthly - $49/mo</option>
                <option value="Quarterly">Quarterly - $129/3mo</option>
                <option value="Yearly">Yearly - $399/yr</option>
              </Select>
              <Select label="Preferred Trainer" value={trainer} onChange={(e) => setTrainer(e.target.value)}>
                <option value="Trainer A">Trainer A (Strength)</option>
                <option value="Trainer B">Trainer B (Bodybuilding)</option>
                <option value="Trainer C">Trainer C (Cardio/HIIT)</option>
              </Select>
            </div>
          </div>
          
          <Button disabled={loading} type="submit" className="w-full text-lg py-4">{loading ? "Registering Profile..." : "Complete Registration"}</Button>
        </form>

        <div className="text-sm text-slate-300 mt-4">
          Already have account? <Link className="text-pink-300 hover:text-pink-200" to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}
