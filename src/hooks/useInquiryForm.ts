"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/trackClient";

export type InquiryKind = "wholesale" | "tender";

export const ORGANISATION_TYPES = [
  {
    value: "Hospital / Clinic",
    label: { en: "Hospital, diagnostic centre or clinic", bn: "হাসপাতাল, ডায়াগনস্টিক বা ক্লিনিক" },
  },
  {
    value: "Pharmaceutical / Research Lab",
    label: { en: "Pharmaceutical, QC or research lab", bn: "ফার্মাসিউটিক্যাল, কিউসি বা গবেষণা ল্যাব" },
  },
  {
    value: "Factory / Industrial Plant",
    label: { en: "Factory, contractor or industrial plant", bn: "কারখানা, ঠিকাদার বা ইন্ডাস্ট্রিয়াল প্ল্যান্ট" },
  },
  {
    value: "Government / NGO / University",
    label: { en: "University, NGO or government", bn: "বিশ্ববিদ্যালয়, এনজিও বা সরকারি প্রতিষ্ঠান" },
  },
];

/** State and submission for the two inquiry forms (contact and tender). */
export function useInquiryForm(kind: InquiryKind) {
  const { lang } = useLanguage();
  const [company, setCompany] = useState("");
  const [person, setPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState(ORGANISATION_TYPES[0].value);
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !phone.trim() || !notes.trim()) return;

    const details =
      kind === "tender"
        ? {
            company: `${company} (${organisation})`,
            location: "Dhaka / Bangladesh",
            inquiryType: "hospital_enlistment",
            message: `[Institutional Tender / Brand Indenting Inquiry]\n${notes}`,
            items: [
              {
                productId: "institutional-tender-indent",
                title: `Institutional / Custom Brand Tender (${organisation})`,
                model: "Custom Specification",
                quantity: "As per BOQ / Tender",
              },
            ],
          }
        : {
            company,
            location: "Dhaka, Bangladesh",
            inquiryType: "wholesale_quote",
            message: notes,
            items: [
              {
                productId: "direct-contact-inquiry",
                title: "General / Direct Contact Page Inquiry",
                model: "Custom Wholesale",
                quantity: "Inquiry",
              },
            ],
          };

    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...details,
          name: person || company,
          phone,
          email,
          lang,
          website_url_hp: honeypot,
        }),
      });
      if (res.ok) {
        trackEvent({ type: "rfq_submit", lang });
        setSent(true);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(
          data.error ||
            (lang === "bn"
              ? "মোবাইল নম্বর ও প্রয়োজনীয় তথ্যগুলো আবার দেখে নিন।"
              : "Please check the phone number and required fields.")
        );
      }
    } catch {
      setError(
        lang === "bn"
          ? "ইন্টারনেট সংযোগে সমস্যা হয়েছে। হোয়াটসঅ্যাপে পাঠাতে পারেন।"
          : "The message could not be sent. Please try WhatsApp instead."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setSent(false);
    setNotes("");
  };

  return {
    company, setCompany,
    person, setPerson,
    phone, setPhone,
    email, setEmail,
    organisation, setOrganisation,
    notes, setNotes,
    honeypot, setHoneypot,
    submitting, sent, error, submit, reset,
  };
}
