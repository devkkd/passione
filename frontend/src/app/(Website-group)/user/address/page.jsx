"use client";

import { useState } from "react";

const COUNTRIES = [
  "Thailand", "United States", "United Kingdom", "Japan", "Singapore",
  "Australia", "France", "Germany", "India", "UAE", "Canada", "Other",
];

const REGIONS = [
  "Bangkok", "Chiang Mai", "Phuket", "California", "New York", "Florida",
  "London", "Tokyo", "Singapore", "Other",
];

const SILVER_BTN = "linear-gradient(180deg, #E9E9F3 0%, #767682 100%)";

const emptyForm = {
  firstName: "", lastName: "",
  country: "", address: "",
  city: "", region: "",
  zip: "", phone: "",
  defaultShipping: false,
  defaultBilling: false,
};

function Field({ label, placeholder, value, onChange, required, type = "text" }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] text-gray-600">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="border-b border-gray-300 bg-transparent py-2 text-[13px] text-gray-700 placeholder-gray-300 focus:outline-none focus:border-gray-600 transition-colors"
      />
    </div>
  );
}

function SelectField({ label, placeholder, value, onChange, options, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[12px] text-gray-600">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={onChange}
          required={required}
          className="w-full appearance-none border-b border-gray-300 bg-transparent py-2 pr-8 text-[13px] text-gray-700 focus:outline-none focus:border-gray-600 transition-colors"
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <svg className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" fill="currentColor" viewBox="0 0 10 6">
          <path d="M0 0l5 6 5-6z" />
        </svg>
      </div>
    </div>
  );
}

export default function AddressPage() {
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const set = (field) => (e) =>
    setForm((p) => ({ ...p, [field]: e.target.value }));
  const setCheck = (field) => (e) =>
    setForm((p) => ({ ...p, [field]: e.target.checked }));

  const handleSave = (e) => {
    e.preventDefault();
    if (editIndex !== null) {
      setAddresses((prev) =>
        prev.map((a, i) => (i === editIndex ? form : a))
      );
      setEditIndex(null);
    } else {
      setAddresses((prev) => [...prev, form]);
    }
    setForm(emptyForm);
    setShowForm(false);
  };

  const handleEdit = (i) => {
    setForm(addresses[i]);
    setEditIndex(i);
    setShowForm(true);
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditIndex(null);
    setShowForm(false);
  };

  const defaultLabel = (addr) => {
    if (addr.defaultShipping && addr.defaultBilling) return "Shipping & Billing";
    if (addr.defaultShipping) return "Shipping";
    if (addr.defaultBilling) return "Billing";
    return null;
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="font-super text-xl font-normal text-gray-900">Address Book</h2>

      {/* ── Saved addresses list ── */}
      {!showForm && addresses.length > 0 && (
        <div className="flex flex-col gap-4">
          {addresses.map((addr, i) => {
            const label = defaultLabel(addr);
            return (
              <div key={i} className="border border-gray-200 p-5 flex items-start justify-between gap-4">
                <div className="flex flex-col gap-0.5">
                  {label && (
                    <p className="text-[12px] font-semibold text-gray-700 mb-1">
                      {addr.address} - {addr.zip} ({label})
                    </p>
                  )}
                  <p className="text-[13px] text-gray-800 font-medium">
                    {addr.firstName} {addr.lastName}
                  </p>
                  <p className="text-[13px] text-gray-600">{addr.address}</p>
                  <p className="text-[13px] text-gray-600">
                    {addr.city}{addr.region ? `, ${addr.region}` : ""} {addr.zip}
                  </p>
                  <p className="text-[13px] text-gray-600">{addr.phone}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => handleEdit(i)}
                    className="text-[12px] font-semibold text-gray-700 underline underline-offset-4 hover:text-gray-900 transition-colors"
                  >
                    EDIT
                  </button>
                  {label && (
                    <span className="px-3 py-1.5 bg-gray-100 text-[11px] font-semibold text-gray-600 tracking-wide">
                      Default Addresses
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── Empty state ── */}
      {!showForm && addresses.length === 0 && (
        <p className="text-[13px] text-gray-400 border-t border-gray-100 pt-4">
          You do not have any stored addresses.
        </p>
      )}

      {/* ── Add / Edit form ── */}
      {showForm && (
        <div>
          <h3 className="text-[15px] font-semibold text-gray-900 mb-6">
            {editIndex !== null ? "Edit Address" : "Add New Address"}
          </h3>

          <form onSubmit={handleSave} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              <Field label="First name*" placeholder="Enter your first name*" value={form.firstName} onChange={set("firstName")} required />
              <Field label="Last name*" placeholder="Enter your last name*" value={form.lastName} onChange={set("lastName")} required />
              <SelectField label="Country/Region*" placeholder="Select Country/Region*" value={form.country} onChange={set("country")} options={COUNTRIES} required />
              <Field label="Address*" placeholder="Enter your address*" value={form.address} onChange={set("address")} required />
              <Field label="City*" placeholder="Enter your city*" value={form.city} onChange={set("city")} required />
              <SelectField label="Region*" placeholder="Select Region*" value={form.region} onChange={set("region")} options={REGIONS} required />
              <Field label="Zip / Postal code*" placeholder="Enter your Zip / Postal code*" value={form.zip} onChange={set("zip")} required />
              <Field label="Recipient's Phone Number*" placeholder="Enter recipient's phone number*" type="tel" value={form.phone} onChange={set("phone")} required />
            </div>

            {/* Checkboxes */}
            <div className="flex flex-col gap-3 mt-2">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.defaultShipping}
                  onChange={setCheck("defaultShipping")}
                  className="w-4 h-4 border border-gray-400 accent-gray-900"
                />
                <span className="text-[13px] text-gray-700">Set as default Shipping Address</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.defaultBilling}
                  onChange={setCheck("defaultBilling")}
                  className="w-4 h-4 border border-gray-400 accent-gray-900"
                />
                <span className="text-[13px] text-gray-700">Set as default Billing Address</span>
              </label>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-2">
              <button
                type="submit"
                className="px-10 py-3 text-[12px] font-semibold tracking-widest uppercase text-white hover:opacity-90 transition-opacity"
                style={{ background: SILVER_BTN }}
              >
                Save
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-8 py-3 border border-gray-300 text-[12px] font-semibold tracking-widest uppercase text-gray-600 hover:border-gray-500 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ── Add New Address button ── */}
      {!showForm && (
        <button
          onClick={() => { setForm(emptyForm); setEditIndex(null); setShowForm(true); }}
          className="w-fit px-10 py-3 text-[12px] font-semibold tracking-widest uppercase text-white hover:opacity-90 transition-opacity mt-2"
          style={{ background: SILVER_BTN }}
        >
          Add New Address
        </button>
      )}
    </div>
  );
}
