"use client";

import { useState } from "react";

// Reusable Input Component for the password fields
const PasswordInput = ({ label, placeholder, value, onChange }) => {
  return (
    <div className="flex flex-col gap-4">
      <label className="text-[15px] text-gray-900">{label}</label>
      <div className="relative">
        <input
          type="password"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required
          className="w-full border-b border-gray-300 pb-3 text-[15px] text-gray-800 placeholder-gray-400 bg-transparent focus:outline-none focus:border-gray-600 transition-colors pr-8"
        />
        <button type="button" className="absolute right-0 top-0 text-black">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            fill="none" 
            viewBox="0 0 24 24" 
            strokeWidth={1.5} 
            stroke="currentColor" 
            className="w-6 h-6"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default function PasswordPage() {
  const [form, setForm] = useState({ old: "", new: "", confirm: "" });
  const set = (f) => (e) => setForm((p) => ({ ...p, [f]: e.target.value }));

  return (
    <div className="flex flex-col bg-white font-sans px-8 max-w-[600px]">
      <h1 className="text-[32px] font-serif text-black mb-5 tracking-wide font-medium">
        Password
      </h1>
      
      <form 
        className="flex flex-col gap-5"
        onSubmit={(e) => { e.preventDefault(); alert("Password updated (demo)"); }}
      >
        <PasswordInput 
          label="Old Password*" 
          placeholder="Enter your old password" 
          value={form.old} 
          onChange={set("old")} 
        />
        <PasswordInput 
          label="New Password*" 
          placeholder="Enter your new password" 
          value={form.new} 
          onChange={set("new")} 
        />
        <PasswordInput 
          label="Confirm password*" 
          placeholder="Enter your confirm password" 
          value={form.confirm} 
          onChange={set("confirm")} 
        />

        {/* Validation Checklist */}
        <div className="text-[14px] text-gray-800 flex flex-col gap-2 -mt-2">
          <div className="flex items-center gap-2">
            <span className="flex-1">✓ A minimum of 8 character(s)</span>
            <span className="flex-1">✓ A minimum of 1 number</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex-1">✓ A minimum of 1 uppercase letter</span>
            <span className="flex-1">✓ A minimum of 1 lowercase letter</span>
          </div>
          <div>
            <span>✓ A minimum of 1 special character</span>
          </div>
        </div>

        {/* Save Button */}
        <button 
          type="submit"
          className="mt-8 w-[280px] py-4 text-white text-[13px] font-medium tracking-widest uppercase transition-opacity hover:opacity-90"
          style={{ background: "linear-gradient(180deg, #E9E9F3 0%, #767682 100%)" }}
        >
          SAVE
        </button>
      </form>
    </div>
  );
}