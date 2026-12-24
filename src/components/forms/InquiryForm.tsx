"use client";

import { useEffect } from "react";
import { CircleCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { InquiryKind, ORGANISATION_TYPES, useInquiryForm } from "@/hooks/useInquiryForm";
import { getCustomSourcingWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/trackClient";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function InquiryForm({ kind }: { kind: InquiryKind }) {
  const { t, lang } = useLanguage();
  const form = useInquiryForm(kind);
  const { setNotes } = form;

  // Links such as "Hose and hose reel" arrive here with ?item=… filled in.
  useEffect(() => {
    const item = new URLSearchParams(window.location.search).get("item");
    if (item) setNotes(`${item.slice(0, 120)}: `);
  }, [setNotes]);

  const whatsapp = (topic: string) => (
    <a
      href={getCustomSourcingWhatsAppUrl(topic, lang)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent({ type: "whatsapp_click", lang })}
      className="btn btn-leaf min-h-[46px] text-[14px]"
    >
      <WhatsAppIcon className="size-[18px]" />
      {t({ en: "Send on WhatsApp", bn: "হোয়াটসঅ্যাপে পাঠান" })}
    </a>
  );

  if (form.sent) {
    return (
      <div role="status" className="py-10 text-center">
        <CircleCheck className="mx-auto size-12 text-leaf" strokeWidth={1.5} />
        <h3 className="mt-4 text-[20px] font-semibold text-ink">
          {t({ en: "We have your request", bn: "আপনার রিকোয়েস্ট পেয়েছি" })}
        </h3>
        <p className="mx-auto mt-2 max-w-[420px]">
          {t({
            en: "Efaz Alam, our business manager, will reply with prices and availability.",
            bn: "আমাদের বিজনেস ম্যানেজার ইফাজ আলম দর ও স্টক জানিয়ে উত্তর দেবেন।",
          })}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-[10px]">
          {whatsapp(`${form.company} - ${form.notes}`)}
          <button type="button" onClick={form.reset} className="btn btn-line min-h-[46px] text-[14px]">
            {t({ en: "Send another", bn: "আরেকটি পাঠান" })}
          </button>
        </div>
      </div>
    );
  }

  const optional = <span className="font-normal text-quiet"> {t({ en: "(optional)", bn: "(ঐচ্ছিক)" })}</span>;

  return (
    <form onSubmit={form.submit} className="relative space-y-[18px]">
      <input
        type="text"
        name="website_url_hp"
        value={form.honeypot}
        onChange={(e) => form.setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px"
      />
      <div className="grid gap-[18px] sm:grid-cols-2">
        <label>
          <span className="field-label">{t({ en: "Company or institution", bn: "প্রতিষ্ঠানের নাম" })}</span>
          <input className="field" required autoComplete="organization" value={form.company} onChange={(e) => form.setCompany(e.target.value)} />
        </label>
        {kind === "tender" ? (
          <label>
            <span className="field-label">{t({ en: "Type of organisation", bn: "প্রতিষ্ঠানের ধরন" })}</span>
            <select className="field" value={form.organisation} onChange={(e) => form.setOrganisation(e.target.value)}>
              {ORGANISATION_TYPES.map((o) => (
                <option key={o.value} value={o.value}>
                  {t(o.label)}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <label>
            <span className="field-label">
              {t({ en: "Your name", bn: "আপনার নাম" })}
              {optional}
            </span>
            <input className="field" autoComplete="name" value={form.person} onChange={(e) => form.setPerson(e.target.value)} />
          </label>
        )}
        <label>
          <span className="field-label">{t({ en: "Phone or WhatsApp", bn: "ফোন বা হোয়াটসঅ্যাপ" })}</span>
          <input className="field" type="tel" required autoComplete="tel" placeholder="01XXXXXXXXX" value={form.phone} onChange={(e) => form.setPhone(e.target.value)} />
        </label>
        <label>
          <span className="field-label">
            {t({ en: "Email", bn: "ইমেইল" })}
            {optional}
          </span>
          <input className="field" type="email" autoComplete="email" value={form.email} onChange={(e) => form.setEmail(e.target.value)} />
        </label>
        {kind === "tender" && (
          <label className="sm:col-span-2">
            <span className="field-label">
              {t({ en: "Contact person", bn: "যোগাযোগের ব্যক্তি" })}
              {optional}
            </span>
            <input className="field" autoComplete="name" value={form.person} onChange={(e) => form.setPerson(e.target.value)} />
          </label>
        )}
      </div>
      <label className="block">
        <span className="field-label">
          {kind === "tender"
            ? t({ en: "Items, specifications and quantities", bn: "পণ্য, স্পেসিফিকেশন ও পরিমাণ" })
            : t({ en: "What do you need?", bn: "কী প্রয়োজন?" })}
        </span>
        <textarea
          className="field"
          rows={5}
          required
          value={form.notes}
          onChange={(e) => form.setNotes(e.target.value)}
          placeholder={
            kind === "tender"
              ? t({
                  en: "e.g. 20 semi-fowler beds with mattress, 20 bedside lockers, delivery to Gazipur",
                  bn: "যেমন: ম্যাট্রেসসহ ২০টি সেমি-ফাউলার বেড, ২০টি বেডসাইড লকার, ডেলিভারি গাজীপুর",
                })
              : t({
                  en: "e.g. 60 pairs steel-toe shoes, sizes 40 to 44",
                  bn: "যেমন: স্টিল-টো জুতা ৬০ জোড়া, সাইজ ৪০ থেকে ৪৪",
                })
          }
        />
      </label>
      {form.error && (
        <p role="alert" className="rounded-btn bg-[#fdecec] px-4 py-3 text-[14px] text-signal-dark">
          {form.error}
        </p>
      )}
      <div className="grid gap-[10px] sm:grid-cols-2">
        <button type="submit" disabled={form.submitting} className="btn btn-brand min-h-[46px] text-[14px]">
          {form.submitting
            ? t({ en: "Sending…", bn: "পাঠানো হচ্ছে…" })
            : t({ en: "Send request", bn: "রিকোয়েস্ট পাঠান" })}
        </button>
        {whatsapp(form.notes || (kind === "tender" ? "Institutional tender" : "Wholesale inquiry"))}
      </div>
    </form>
  );
}
