"use client";

import { useUser } from "@/Context/UserContext";

// Reusable Input Component to keep the main layout clean
const InputField = ({ label, value, placeholder, type = "text", hasChevron }) => (
  <div className="flex flex-col gap-4 relative">
    <label className="text-[14px] text-gray-800">{label}</label>
    <div className="relative">
      <input
        type={type}
        defaultValue={value}
        placeholder={placeholder}
        className={`w-full border-b border-gray-300 pb-3 text-[14px] text-gray-900 bg-transparent outline-none focus:border-gray-600 ${
          placeholder ? "placeholder-gray-300" : ""
        } ${hasChevron ? "pr-8 cursor-pointer" : ""}`}
        readOnly={hasChevron} // Making it read-only if it's meant to act like a select dropdown
      />
      {hasChevron && (
        <svg
          className="w-5 h-5 absolute right-0 top-0 text-black pointer-events-none"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
        </svg>
      )}
    </div>
  </div>
);

export default function ProfileInfoPage() {
  const { user } = useUser();

  // Using fallbacks to match the screenshot visually in case context is empty during testing
  const formData = {
    firstName: user?.firstName || "John",
    lastName: user?.lastName || "Deo",
    email: user?.email || "johndeo@gmail.com",
    country: user?.country || "India",
    phone: user?.phone || "1234567890",
    birthday: user?.birthday || "01/24/1999",
    gender: user?.gender || "Male",
    relationship: user?.relationship || "Marriage",
    anniversaryDate: user?.anniversaryDate || "03/20/2018",
  };

  return (
    <div className="flex min-h-screen bg-white font-sans">


      {/* MAIN CONTENT FORM */}
      <main className="flex-1">
        <h1 className="text-3xl font-serif text-black mb-5 tracking-wide">Profile Information</h1>

        <form className="flex gap-[15px] max-w-[1000px]">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-5 flex-1">
            <InputField label="First name*" value={formData.firstName} />
            <InputField label="Last name*" value={formData.lastName} />
            <InputField label="Email address*" value={formData.email} type="email" />
            <InputField label="Confirm Email address*" placeholder="Enter confirm email address*" type="email" />

            <div className="mt-8">
              <button
                type="button"
                className="w-full max-w-[280px] py-4 text-white text-[13px] font-medium tracking-widest uppercase transition-opacity hover:opacity-90"
                style={{ background: 'linear-gradient(180deg, #E9E9F3 0%, #767682 100%)' }}
              >
                SAVE
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-5 flex-1">
            <InputField label="Country*" value={formData.country} hasChevron />
            <InputField label="Mobile Phone Number*" value={formData.phone} type="tel" />
            <InputField label="Birthday*" value={formData.birthday} />
            <InputField label="Gender (Optional)" value={formData.gender} hasChevron />
            <InputField label="Relationship Status (Optional)" value={formData.relationship} hasChevron />
            <InputField label="Anniversary Date (Optional)" value={formData.anniversaryDate} />
          </div>
        </form>
      </main>
      
    </div>
  );
}