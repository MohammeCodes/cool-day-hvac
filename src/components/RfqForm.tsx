"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

interface RfqFormProps {
  lang: "en" | "am";
  dark: boolean;
}

const labels = {
  en: {
    heading: "Request a Quotation (RFQ)",
    subheading: "Send your project specs or bulk order details. Our sales team responds quickly.",
    company: "Company / Organization Name *",
    contact: "Contact Person Name *",
    phone: "Phone Number *",
    email: "Email Address (Optional)",
    product: "Product / Category of Interest",
    quantity: "Estimated Quantity / Dimensions",
    message: "Project Details / Message",
    submit: "Submit Quote Request",
    submitting: "Submitting...",
    successTitle: "Request Submitted!",
    successDesc: "Thank you. Your RFQ has been saved and our team will contact you shortly.",
    errorMsg: "Something went wrong. Please check your connection and try again.",
    placeholders: {
      company: "e.g., Abyssinia Hotels PLC",
      contact: "e.g., Abebe Kebede",
      phone: "+251 9...",
      email: "name@company.com",
      product: "Select a category",
      quantity: "e.g., 2 units of 5×4×3m cold room",
      message: "Share delivery location, temperature needs, or special requests...",
    },
    categories: [
      "Cold Rooms (Walk-in Chiller/Freezer)",
      "Condensing Units (Bitzer / Copeland / Danfoss)",
      "Commercial ACs (Split / Ducted / VRF)",
      "Compressors & Refrigerant Gases",
      "Copper Pipes & HVAC Tools",
      "Control Panels & Spare Parts",
    ],
  },
  am: {
    heading: "የዋጋ መጠየቂያ (RFQ)",
    subheading: "የፕሮጀክትዎን ወይም የጅምላ ግዢ ዝርዝር ይላኩልን። የሽያጭ ቡድናችን በፍጥነት ያገኝዎታል።",
    company: "የድርጅት ስም *",
    contact: "የተወካይ / የእርስዎ ስም *",
    phone: "ስልክ ቁጥር *",
    email: "ኢሜይል (ካለ)",
    product: "የሚፈልጉት ምርት / ዘርፍ",
    quantity: "ብዛት / መጠን",
    message: "ተጨማሪ መረጃ / መልዕክት",
    submit: "ጥያቄውን ላክ",
    submitting: "በመላክ ላይ...",
    successTitle: "ጥያቄዎ ደርሶናል!",
    successDesc: "እናመሰግናለን። መረጃዎ ተመዝግቧል፣ ቡድናችን በቅርቡ ይደውልልዎታል።",
    errorMsg: "ስህተት ተፈጥሯል። እባክዎ ኢንተርኔትዎን አረጋግጠው እንደገና ይሞክሩ።",
    placeholders: {
      company: "ምሳሌ፦ አቢሲኒያ ሆቴሎች",
      contact: "ምሳሌ፦ አበበ ከበደ",
      phone: "+251 9...",
      email: "name@company.com",
      product: "ዘርፍ ይምረጡ",
      quantity: "ምሳሌ፦ 2 ፍሬ 5×4×3ሜ ኮልድ ሩም",
      message: "የማስረከቢያ ቦታ፣ የሙቀት መጠን ወይም ሌላ መረጃ...",
    },
    categories: [
      "ኮልድ ሩም (Cold Rooms)",
      "Condensing Units (Bitzer / Copeland / Danfoss)",
      "የንግድ ኤሲ (Commercial ACs)",
      "ኮምፕሬሰሮች እና ጋዞች",
      "የኮፐር ቱቦዎች እና መሳሪያዎች",
      "መቆጣጠሪያዎች እና መለዋወጫዎች",
    ],
  },
};

export default function RfqForm({ lang, dark }: RfqFormProps) {
  const t = labels[lang];
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const [form, setForm] = useState({
    company_name: "",
    contact_name: "",
    phone: "",
    email: "",
    product_interest: "",
    quantity: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("idle");

    try {
      const { error } = await supabase.from("rfqs").insert([
        {
          company_name: form.company_name.trim(),
          contact_name: form.contact_name.trim(),
          phone: form.phone.trim(),
          email: form.email.trim() || null,
          product_interest: form.product_interest || null,
          quantity: form.quantity.trim() || null,
          message: form.message.trim() || null,
          status: "new",
        },
      ]);

      if (error) throw error;

      setStatus("success");
      setForm({
        company_name: "",
        contact_name: "",
        phone: "",
        email: "",
        product_interest: "",
        quantity: "",
        message: "",
      });
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = `w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-[#C8161D] ${
    dark
      ? "bg-[#121212] border-neutral-700 text-white placeholder-neutral-500"
      : "bg-white border-neutral-300 text-neutral-900 placeholder-neutral-400"
  }`;

  return (
    <section id="rfq" className={`py-20 px-6 ${dark ? "bg-[#141414]" : "bg-[#F9F9F9]"}`}>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block rounded-full bg-[#A51212]/10 px-4 py-1 text-xs font-semibold text-[#A51212] uppercase tracking-wider">
            B2B & Bulk Supply
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">{t.heading}</h2>
          <p className={`text-sm md:text-base mt-2 ${dark ? "text-neutral-400" : "text-neutral-600"}`}>
            {t.subheading}
          </p>
        </div>

        <div
          className={`rounded-3xl p-6 md:p-10 border shadow-sm ${
            dark ? "bg-[#1e1e1e] border-neutral-800" : "bg-white border-neutral-200"
          }`}
        >
          {status === "success" ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto" />
              <h3 className="text-2xl font-bold">{t.successTitle}</h3>
              <p className={`text-sm ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
                {t.successDesc}
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="rounded-full bg-[#A51212] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#C8161D] transition"
              >
                {lang === "en" ? "Send Another Request" : "ሌላ ጥያቄ ይላኩ"}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t.company}</label>
                  <input
                    required
                    type="text"
                    placeholder={t.placeholders.company}
                    className={inputClass}
                    value={form.company_name}
                    onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t.contact}</label>
                  <input
                    required
                    type="text"
                    placeholder={t.placeholders.contact}
                    className={inputClass}
                    value={form.contact_name}
                    onChange={(e) => setForm({ ...form, contact_name: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t.phone}</label>
                  <input
                    required
                    type="tel"
                    placeholder={t.placeholders.phone}
                    className={inputClass}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t.email}</label>
                  <input
                    type="email"
                    placeholder={t.placeholders.email}
                    className={inputClass}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t.product}</label>
                  <select
                    className={inputClass}
                    value={form.product_interest}
                    onChange={(e) => setForm({ ...form, product_interest: e.target.value })}
                  >
                    <option value="">{t.placeholders.product}</option>
                    {t.categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t.quantity}</label>
                  <input
                    type="text"
                    placeholder={t.placeholders.quantity}
                    className={inputClass}
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">{t.message}</label>
                <textarea
                  rows={4}
                  placeholder={t.placeholders.message}
                  className={inputClass}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-2 text-xs text-red-600 dark:text-red-400">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{t.errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 rounded-full bg-[#A51212] py-3.5 text-sm font-semibold text-white hover:bg-[#C8161D] transition disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                {loading ? t.submitting : t.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
