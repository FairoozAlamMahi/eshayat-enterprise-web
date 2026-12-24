"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { CircleCheck, ClipboardList, Trash2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { getBasketWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/trackClient";
import { ProductImage } from "@/components/ui/ProductImage";
import { Sheet } from "@/components/ui/Sheet";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const EMPTY = { name: "", company: "", phone: "", email: "", location: "", message: "" };

export function RfqDrawer() {
  const { lang, t } = useLanguage();
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, clearBasket } = useRfqBasket();
  const [buyer, setBuyer] = useState(EMPTY);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const close = () => {
    setIsOpen(false);
    setSubmitted(false);
  };
  const set = (key: keyof typeof EMPTY) => (e: { target: { value: string } }) =>
    setBuyer((b) => ({ ...b, [key]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...buyer,
          website_url_hp: honeypot,
          lang,
          inquiryType: "wholesale_quote",
          items: items.map((i) => ({
            productId: i.product.id,
            title: i.product.title.en,
            model: i.product.model,
            quantity: i.quantityNote,
          })),
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        clearBasket();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(
          data.error ||
            t({
              en: "Please check the phone number and required fields.",
              bn: "মোবাইল নম্বর ও প্রয়োজনীয় তথ্যগুলো আবার দেখে নিন।",
            })
        );
      }
    } catch {
      setError(
        t({
          en: "The request could not be sent. Please use WhatsApp instead.",
          bn: "রিকোয়েস্ট পাঠানো যায়নি। হোয়াটসঅ্যাপে পাঠাতে পারেন।",
        })
      );
    } finally {
      setSubmitting(false);
    }
  };

  const optional = (
    <span className="font-normal text-quiet"> {t({ en: "(optional)", bn: "(ঐচ্ছিক)" })}</span>
  );

  return (
    <Sheet
      open={isOpen}
      onClose={close}
      title={
        <>
          {t({ en: "Quote list", bn: "কোটেশন লিস্ট" })}
          {items.length > 0 && <span className="font-normal text-quiet"> ({items.length})</span>}
        </>
      }
    >
      <div className="grow overflow-y-auto overscroll-contain">
        {submitted ? (
          <div className="px-6 py-16 text-center">
            <CircleCheck className="mx-auto size-12 text-leaf" strokeWidth={1.5} />
            <h3 className="mt-4 text-[22px] font-semibold text-ink">
              {t({ en: "We have your request", bn: "আপনার রিকোয়েস্ট পেয়েছি" })}
            </h3>
            <p className="mx-auto mt-2 max-w-[320px]">
              {t({
                en: "We will call or message you on the number you gave with prices and stock.",
                bn: "দর ও স্টক জানাতে আপনার দেওয়া নম্বরে আমরা কল বা মেসেজ করব।",
              })}
            </p>
            <button type="button" onClick={close} className="btn btn-brand mt-6">
              {t({ en: "Back to products", bn: "পণ্যে ফিরে যান" })}
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <ClipboardList className="mx-auto size-12 text-brand" strokeWidth={1.3} />
            <h3 className="mt-4 text-[22px] font-semibold text-ink">
              {t({ en: "Your list is empty", bn: "লিস্টে কিছু নেই" })}
            </h3>
            <p className="mx-auto mt-2 max-w-[320px]">
              {t({
                en: "Add the products you need, then send them to us together for one quotation.",
                bn: "প্রয়োজনীয় পণ্যগুলো যোগ করে একসাথে পাঠান, আমরা একটি কোটেশনে সব দর জানাব।",
              })}
            </p>
            <Link href="/products" onClick={close} className="btn btn-brand mt-6">
              {t({ en: "Browse products", bn: "পণ্য দেখুন" })}
            </Link>
          </div>
        ) : (
          <>
            <ul className="divide-y divide-line px-5">
              {items.map(({ product, quantityNote }) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <span className="relative size-[72px] shrink-0 overflow-hidden border border-line">
                    <ProductImage product={product} sizes="72px" />
                  </span>
                  <div className="min-w-0 grow">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={close}
                      className="line-clamp-2 text-[14px] font-semibold leading-snug text-ink hover:text-brand"
                    >
                      {t(product.title)}
                    </Link>
                    <label className="mt-2 flex items-center gap-2 text-[13px]">
                      <span className="shrink-0">{t({ en: "Quantity", bn: "পরিমাণ" })}</span>
                      <input
                        type="text"
                        value={quantityNote === "Wholesale Inquiry" ? "" : quantityNote}
                        onChange={(e) => updateQuantity(product.id, e.target.value)}
                        placeholder={t({ en: "e.g. 50 pieces", bn: "যেমন ৫০ পিস" })}
                        className="field min-h-[38px] py-1 text-[14px]"
                      />
                    </label>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    aria-label={`${t({ en: "Remove", bn: "বাদ দিন" })}: ${t(product.title)}`}
                    className="grid size-9 shrink-0 place-items-center rounded-full text-quiet hover:bg-[#fdecec] hover:text-signal"
                  >
                    <Trash2 className="size-[17px]" />
                  </button>
                </li>
              ))}
            </ul>

            <form id="rfq-form" onSubmit={submit} className="space-y-4 bg-panel px-5 py-6">
              <h3 className="text-[18px] font-semibold text-ink">
                {t({ en: "Where should we send the quote?", bn: "কোটেশন কোথায় পাঠাব?" })}
              </h3>
              <input
                type="text"
                name="website_url_hp"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] h-px w-px"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="field-label">{t({ en: "Name", bn: "নাম" })}</span>
                  <input className="field" required autoComplete="name" value={buyer.name} onChange={set("name")} />
                </label>
                <label>
                  <span className="field-label">{t({ en: "Phone or WhatsApp", bn: "ফোন বা হোয়াটসঅ্যাপ" })}</span>
                  <input
                    className="field"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="01XXXXXXXXX"
                    value={buyer.phone}
                    onChange={set("phone")}
                  />
                </label>
                <label>
                  <span className="field-label">
                    {t({ en: "Company", bn: "প্রতিষ্ঠান" })}
                    {optional}
                  </span>
                  <input className="field" autoComplete="organization" value={buyer.company} onChange={set("company")} />
                </label>
                <label>
                  <span className="field-label">
                    {t({ en: "Email", bn: "ইমেইল" })}
                    {optional}
                  </span>
                  <input className="field" type="email" autoComplete="email" value={buyer.email} onChange={set("email")} />
                </label>
              </div>
              <label className="block">
                <span className="field-label">
                  {t({ en: "Delivery location", bn: "ডেলিভারির ঠিকানা" })}
                  {optional}
                </span>
                <input className="field" autoComplete="street-address" value={buyer.location} onChange={set("location")} />
              </label>
              <label className="block">
                <span className="field-label">
                  {t({ en: "Sizes, brands or other details", bn: "সাইজ, ব্র্যান্ড বা অন্যান্য তথ্য" })}
                  {optional}
                </span>
                <textarea className="field" rows={3} value={buyer.message} onChange={set("message")} />
              </label>
              {error && (
                <p role="alert" className="bg-[#fdecec] px-4 py-3 text-[14px] text-signal-dark">
                  {error}
                </p>
              )}
            </form>
          </>
        )}
      </div>

      {!submitted && items.length > 0 && (
        <div className="grid shrink-0 grid-cols-2 gap-[10px] border-t border-line px-5 py-4">
          <button type="submit" form="rfq-form" disabled={submitting} className="btn btn-brand min-h-[46px]">
            {submitting
              ? t({ en: "Sending…", bn: "পাঠানো হচ্ছে…" })
              : t({ en: "Send request", bn: "রিকোয়েস্ট পাঠান" })}
          </button>
          <a
            href={getBasketWhatsAppUrl(items, lang, {
              name: buyer.name,
              company: buyer.company,
              phone: buyer.phone,
              location: buyer.location,
              notes: buyer.message,
            })}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent({ type: "whatsapp_click", lang })}
            className="btn btn-leaf min-h-[46px]"
          >
            <WhatsAppIcon className="size-[18px]" />
            <span className="sm:hidden">WhatsApp</span>
            <span className="max-sm:hidden">{t({ en: "Send on WhatsApp", bn: "হোয়াটসঅ্যাপে পাঠান" })}</span>
          </a>
        </div>
      )}
    </Sheet>
  );
}
