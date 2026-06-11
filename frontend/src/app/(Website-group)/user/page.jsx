"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useUser } from "@/Context/UserContext";
import { orders } from "@/data/orders";

const COUNTRIES = [
  "Thailand", "United States", "United Kingdom", "Japan", "Singapore",
  "Australia", "France", "Germany", "India", "UAE", "Canada", "Other",
];

const GOLD_BTN   = "linear-gradient(180deg, #FAE395 0%, #785F1D 100%)";
const SILVER_BTN = "linear-gradient(180deg, #E9E9F3 0%, #767682 100%)";

// ─── Shared helpers ───────────────────────────────────────────────────────────
function Field({ label, placeholder, type = "text", value, onChange, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] text-gray-500">{label}</label>
      <input
        type={type} placeholder={placeholder} value={value}
        onChange={onChange} required={required}
        className="border-b border-gray-300 bg-transparent py-2 text-[13px] text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] text-gray-500">{label}</label>
      <div className="relative">
        <select value={value} onChange={onChange} required={required}
          className="w-full appearance-none border-b border-gray-300 bg-transparent py-2 pr-8 text-[13px] text-gray-700 focus:outline-none focus:border-gray-600 transition-colors">
          <option value="" disabled />
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <svg className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" fill="currentColor" viewBox="0 0 10 6">
          <path d="M0 0l5 6 5-6z" />
        </svg>
      </div>
    </div>
  );
}

function PasswordField({ label, placeholder, value, onChange, required }) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] text-gray-500">{label}</label>
      <div className="relative">
        <input type={show ? "text" : "password"} placeholder={placeholder}
          value={value} onChange={onChange} required={required}
          className="w-full border-b border-gray-300 bg-transparent py-2 pr-8 text-[13px] text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
        />
        <button type="button" onClick={() => setShow((s) => !s)}
          className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700" tabIndex={-1}>
          {show
            ? <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            : <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
          }
        </button>
      </div>
    </div>
  );
}

function AccountBenefits({ onRegister }) {
  const benefits = [
    "An elevated, seamless checkout journey",
    "Personalized access to your purchase history",
    "Discreetly stored addresses and payment preferences",
    "Invitations to exclusive collections and updates",
  ];
  return (
    <div className="border border-gray-200 p-8">
      <h2 className="font-super text-2xl font-normal text-gray-900 mb-5">Create an Account</h2>
      <ul className="flex flex-col gap-2 mb-8">
        {benefits.map((b) => (
          <li key={b} className="flex items-start gap-2 text-[13px] text-gray-600">
            <span className="text-gray-400 mt-0.5">✓</span> {b}
          </li>
        ))}
      </ul>
      <button onClick={onRegister}
        className="w-full py-3 border border-gray-300 text-[12px] font-semibold tracking-widest uppercase text-gray-700 hover:border-gray-600 transition-colors">
        Create an Account
      </button>
    </div>
  );
}

// ─── Auth views ───────────────────────────────────────────────────────────────
function LoginView({ onForgot, onRegister, onSuccess }) {
  const { login } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  return (
    <div className="flex flex-col gap-8">
      <div className="border border-gray-200 p-8">
        <div className="flex mb-8">
          <button className="flex-1 py-3 border border-gray-900 text-[12px] font-semibold tracking-widest uppercase text-gray-900">Login</button>
          <button onClick={onRegister} className="flex-1 py-3 text-[12px] font-semibold tracking-widest uppercase text-gray-400 hover:text-gray-700 transition-colors">Create an Account</button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); login(email, password) ? onSuccess() : setError("Invalid credentials."); }} className="flex flex-col gap-6">
          <Field label="Email*" placeholder="johndeo@gmail.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <PasswordField label="Password*" placeholder="••••••••••••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="text-red-500 text-[12px]">{error}</p>}
          <button type="button" onClick={onForgot} className="text-left text-[13px] font-semibold text-gray-800 hover:text-gray-500 transition-colors w-fit">Forgot Password?</button>
          <button type="submit" className="w-full py-3.5 text-sm font-semibold tracking-widest uppercase text-white hover:opacity-90" style={{ background: GOLD_BTN }}>Login</button>
        </form>
      </div>
      <AccountBenefits onRegister={onRegister} />
    </div>
  );
}

function ForgotView({ onBack }) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <div className="flex flex-col gap-8">
      <div className="border border-gray-200 p-8">
        <button onClick={onBack} className="flex items-center gap-2 text-[13px] text-gray-500 hover:text-gray-900 mb-6">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
          Back to Login
        </button>
        <div className="inline-block border border-gray-300 px-5 py-3 text-[12px] font-semibold tracking-widest uppercase text-gray-700 mb-6">Forgot Password</div>
        <p className="text-[13px] text-gray-600 leading-relaxed mb-6">To Receive A Password Reset Link,<br />Please Enter The Email Address You Use To Login.</p>
        {sent ? <p className="text-[13px] text-green-600">Reset link sent! Check your inbox.</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="flex flex-col gap-6">
            <Field label="Email*" placeholder="Enter email address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <button type="submit" className="w-full py-3.5 text-sm font-semibold tracking-widest uppercase text-white hover:opacity-90" style={{ background: SILVER_BTN }}>Send Reset Link</button>
          </form>
        )}
      </div>
      <AccountBenefits onRegister={onBack} />
    </div>
  );
}

function RegisterView({ onLogin, onSuccess }) {
  const { register } = useUser();
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", confirmPassword: "", country: "", phone: "", birthday: "", gender: "", relationship: "", anniversaryDate: "", subscribe: true });
  const set = (f) => (e) => setForm((p) => ({ ...p, [f]: e.target.value }));
  const [error, setError] = useState("");

  return (
    <div className="border border-gray-200 p-8">
      <div className="flex mb-8">
        <button onClick={onLogin} className="flex-1 py-3 text-[12px] font-semibold tracking-widest uppercase text-gray-400 hover:text-gray-700 transition-colors">Login</button>
        <button className="flex-1 py-3 border border-gray-900 text-[12px] font-semibold tracking-widest uppercase text-gray-900">Create an Account</button>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); if (form.password !== form.confirmPassword) { setError("Passwords do not match."); return; } register(form); onSuccess(); }} className="flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          <Field label="First name*" placeholder="John" value={form.firstName} onChange={set("firstName")} required />
          <SelectField label="Country*" value={form.country} onChange={set("country")} options={COUNTRIES} required />
          <Field label="Last name*" placeholder="Deo" value={form.lastName} onChange={set("lastName")} required />
          <Field label="Mobile Phone Number*" placeholder="1234567890" type="tel" value={form.phone} onChange={set("phone")} required />
          <Field label="Email address*" placeholder="johndeo@gmail.com" type="email" value={form.email} onChange={set("email")} required />
          <Field label="Birthday*" placeholder="01/24/1999" value={form.birthday} onChange={set("birthday")} required />
          <PasswordField label="Password*" placeholder="••••••••••••••••••" value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} required />
          <SelectField label="Gender (Optional)" value={form.gender} onChange={set("gender")} options={["Male", "Female", "Non-binary", "Prefer not to say"]} />
          <PasswordField label="Confirm password*" placeholder="••••••••••••••••••" value={form.confirmPassword} onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))} required />
          <SelectField label="Relationship Status (Optional)" value={form.relationship} onChange={set("relationship")} options={["Single", "Marriage", "Engaged", "Partnered", "Other"]} />
          <div />
          <Field label="Anniversary Date (Optional)" placeholder="03/20/2018" value={form.anniversaryDate} onChange={set("anniversaryDate")} />
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1">
          {["A minimum of 8 character(s)", "A minimum of 1 number", "A minimum of 1 uppercase letter", "A minimum of 1 lowercase letter", "A minimum of 1 special character"].map((r) => (
            <p key={r} className="text-[11px] text-gray-400">✓ {r}</p>
          ))}
        </div>
        {error && <p className="text-red-500 text-[12px]">{error}</p>}
        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" checked={form.subscribe} onChange={(e) => setForm((p) => ({ ...p, subscribe: e.target.checked }))} className="mt-0.5 w-4 h-4 accent-gray-900" />
          <div>
            <p className="text-[13px] font-semibold text-gray-900">Stay connected with Passione Jewelry</p>
            <p className="text-[12px] text-gray-500 mt-1 leading-relaxed">Receive thoughtful updates across email, messaging, social media, and print.</p>
          </div>
        </label>
        <button type="submit" className="w-full py-3.5 text-sm font-semibold tracking-widest uppercase text-white hover:opacity-90" style={{ background: GOLD_BTN }}>Create an Account</button>
      </form>
    </div>
  );
}

// ─── Dashboard (My Account overview) ─────────────────────────────────────────
function Dashboard({ user }) {
  const recentOrder = orders[0] ?? null;
  const profileRows = [
    { label: "Name",             value: `${user.firstName} ${user.lastName}` },
    { label: "Email",            value: user.email },
    { label: "Phone",            value: user.phone },
    { label: "Birthday",         value: user.birthday },
    { label: "Gender",           value: user.gender },
    { label: "Relationship",     value: user.relationship },
    { label: "Anniversary Date", value: user.anniversaryDate },
  ];

  return (
    <div className="flex flex-col gap-10">
      {/* Recent Order */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-super text-xl font-normal text-gray-900">Recent Order</h2>
          <Link href="/" className="border border-gray-300 px-5 py-2 text-[11px] font-semibold tracking-widest uppercase text-gray-700 hover:border-gray-500 transition-colors">
            Continue Shopping
          </Link>
        </div>
        <div className="border-t border-gray-100 pt-4">
          {recentOrder ? (
            <p className="text-[13px] text-gray-600">
              Order <span className="font-semibold">{recentOrder.id}</span> — {recentOrder.items[0]?.title}
            </p>
          ) : (
            <p className="text-[13px] text-gray-400">You do not have any recent orders.</p>
          )}
        </div>
      </div>

      {/* Profile */}
      <div className="border-t border-gray-100 pt-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-super text-xl font-normal text-gray-900">Profile</h2>
          <Link href="/user/profile-info" className="text-[11px] font-semibold tracking-widest uppercase text-gray-700 underline underline-offset-4 hover:text-gray-500 transition-colors">
            Edit Profile
          </Link>
        </div>
        <div className="flex flex-col gap-3">
          {profileRows.map((r) => r.value ? (
            <div key={r.label} className="grid grid-cols-[160px_1fr] gap-4">
              <span className="text-[13px] font-semibold text-gray-800">{r.label}</span>
              <span className="text-[13px] text-gray-600">{r.value}</span>
            </div>
          ) : null)}
        </div>
      </div>

      {/* Address Book */}
      <div className="border-t border-gray-100 pt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-super text-xl font-normal text-gray-900">Address Book</h2>
          <Link href="/user/address" className="text-[11px] font-semibold tracking-widest uppercase text-gray-700 underline underline-offset-4 hover:text-gray-500 transition-colors">
            Add Address
          </Link>
        </div>
        <p className="text-[13px] text-gray-400">You do not have any stored addresses.</p>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function UserPage() {
  return (
    <Suspense fallback={<div className="w-full min-h-screen bg-white" />}>
      <UserContent />
    </Suspense>
  );
}

function UserContent() {
  const { user } = useUser();
  const searchParams = useSearchParams();
  const router = useRouter();
  const redirect = searchParams.get("redirect") || "/user";

  const [authView, setAuthView] = useState("login");

  const handleSuccess = () => router.push(redirect);

  // Not logged in — show auth forms (layout renders without sidebar)
  if (!user) {
    return (
      <div className="w-full bg-white min-h-screen py-12 px-4">
        <div className="max-w-xl mx-auto">
          {authView === "login"    && <LoginView    onForgot={() => setAuthView("forgot")}   onRegister={() => setAuthView("register")} onSuccess={handleSuccess} />}
          {authView === "forgot"   && <ForgotView   onBack={() => setAuthView("login")} />}
          {authView === "register" && <RegisterView onLogin={() => setAuthView("login")}     onSuccess={handleSuccess} />}
        </div>
      </div>
    );
  }

  // Logged in — layout wraps with sidebar, this renders the dashboard content
  return <Dashboard user={user} />;
}
