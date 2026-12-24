"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Check, ChevronLeft, ChevronRight, Maximize2, Minus, Phone, Plus, Printer } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { useProducts } from "@/hooks/useProducts";
import { rememberProduct } from "@/hooks/useRecentlyViewed";
import { INITIAL_PRODUCTS } from "@/data/initialProducts";
import { getDivisionById } from "@/data/divisions";
import { catalogueHref, categoryLabel } from "@/data/categories";
import { COMPANY_INFO } from "@/data/translations";
import { productGallery } from "@/data/productPhotos";
import { trackEvent } from "@/lib/trackClient";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sheet } from "@/components/ui/Sheet";
import { AddToQuoteButton, WhatsAppButton } from "@/components/products/ProductActions";
import { ProductCard } from "@/components/products/ProductCard";
import { TabHeading, panelId, tabId } from "@/components/products/TabHeading";

const UNITS = [
  { id: "pcs", label: { en: "pieces", bn: "পিস" } },
  { id: "pairs", label: { en: "pairs", bn: "জোড়া" } },
  { id: "box", label: { en: "boxes", bn: "বক্স" } },
  { id: "carton", label: { en: "cartons", bn: "কার্টন" } },
];

const GROUP = "details";

/** "Lead words: rest" and "Lead words (rest)" get a bold lead. */
function Feature({ text }: { text: string }) {
  const match = text.match(/^(.{3,42}?)((?::| \(| [–—]) ?\D.*)$/);
  if (!match) return <>{text}</>;
  return (
    <>
      <strong className="font-semibold text-ink">{match[1]}</strong>
      {match[2]}
    </>
  );
}

export default function ProductDetailPage() {
  const slug = String(useParams()?.slug ?? "");
  const { t, lang } = useLanguage();
  const { setIsCallModalOpen } = useRfqBasket();
  const products = useProducts();

  const product =
    products.find((p) => p.slug === slug || p.id === slug) ??
    INITIAL_PRODUCTS.find((p) => p.slug === slug || p.id === slug);

  const [shown, setShown] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [amount, setAmount] = useState(10);
  const [unit, setUnit] = useState(UNITS[0].id);
  const [tab, setTab] = useState("features");

  const productId = product?.id;
  useEffect(() => {
    setShown(0);
    setTab("features");
    if (!product) return;
    if (product.subcategoryId === "safety-footwear" || product.subcategoryId === "hand-protection") {
      setUnit("pairs");
    }
    rememberProduct(product.slug);
    trackEvent({
      type: "product_view",
      productId: product.id,
      productTitle: product.title.en,
      divisionId: product.divisionId,
    });
    // Only when a different product is opened, not when live data refreshes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  const related = useMemo(() => {
    if (!product) return [];
    const others = products.filter((p) => p.id !== product.id);
    return [
      ...others.filter((p) => p.subcategoryId === product.subcategoryId),
      ...others.filter((p) => p.divisionId === product.divisionId && p.subcategoryId !== product.subcategoryId),
      ...others.filter((p) => p.divisionId !== product.divisionId && p.featured),
    ].slice(0, 5);
  }, [products, product]);

  if (!product) {
    return (
      <div className="wrap py-20 text-center">
        <h1 className="text-[30px] font-bold text-ink">
          {t({ en: "We could not find that product", bn: "পণ্যটি পাওয়া যায়নি" })}
        </h1>
        <Link href="/products" className="btn btn-brand mt-6">
          {t({ en: "See all products", bn: "সকল পণ্য দেখুন" })}
        </Link>
      </div>
    );
  }

  const division = getDivisionById(product.divisionId);
  const sub = division?.subcategories.find((s) => s.id === product.subcategoryId);
  const gallery = productGallery(product);
  const at = Math.min(shown, gallery.length - 1);
  const current = gallery[at];
  const quantity = `${amount} ${t(UNITS.find((u) => u.id === unit)!.label)}`;
  const features =
    lang === "bn" && product.features.bn.length > 0 ? product.features.bn : product.features.en;
  const specs = Object.entries(product.specs ?? {});

  const siblings = products.filter((p) => p.divisionId === product.divisionId);
  const place = siblings.findIndex((p) => p.id === product.id);
  const previous = siblings[(place - 1 + siblings.length) % siblings.length];
  const next = siblings[(place + 1) % siblings.length];

  const stock = {
    in_stock: { en: "In stock", bn: "স্টকে আছে" },
    available_bulk: { en: "Available for bulk order", bn: "বাল্ক অর্ডারে পাওয়া যায়" },
    custom_sourcing: { en: "Supplied to order", bn: "অর্ডারে সরবরাহ করা হয়" },
  }[product.status];

  const tabs = [
    { id: "features", label: t({ en: "Features", bn: "বৈশিষ্ট্য" }) },
    ...(specs.length > 0 ? [{ id: "specs", label: t({ en: "Specifications", bn: "স্পেসিফিকেশন" }) }] : []),
    { id: "ordering", label: t({ en: "Ordering", bn: "অর্ডার" }) },
  ];
  const panel = (id: string) => ({
    role: "tabpanel",
    id: panelId(GROUP, id),
    "aria-labelledby": tabId(GROUP, id),
  });

  const arrow = "grid size-10 place-items-center text-ink hover:text-brand";
  const pager = "grid size-9 place-items-center text-ink hover:text-brand";
  const stepper = "grid w-11 shrink-0 place-items-center text-ink hover:bg-brand-tint disabled:text-[#b9bfb1]";
  const term = "font-semibold text-ink";

  return (
    <div>
      <div className="wrap mb-6 hidden items-center justify-between border-b border-line pb-4 print:flex">
        <Image src="/brand/logo.svg" alt="M/S Eshayat Enterprise" width={172} height={48} unoptimized />
        <p className="text-right text-[12px] leading-snug">
          {COMPANY_INFO.phonePrimary}, {COMPANY_INFO.phoneSales}
          <br />
          {COMPANY_INFO.email}
          <br />
          {t(COMPANY_INFO.address)}
        </p>
      </div>

      <div className="no-print bg-panel">
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <Breadcrumb
            items={[
              { label: t({ en: "Home", bn: "হোম" }), href: "/" },
              ...(division ? [{ label: t(categoryLabel(division.id)), href: catalogueHref(division.id) }] : []),
              ...(division && sub ? [{ label: t(sub.name), href: catalogueHref(division.id, sub.id) }] : []),
              { label: t(product.title) },
            ]}
            className="min-w-0"
          />
          {siblings.length > 1 && (
            <div className="hidden shrink-0 md:flex">
              <Link href={`/products/${previous.slug}`} aria-label={`${t({ en: "Previous product", bn: "আগের পণ্য" })}: ${t(previous.title)}`} className={pager}>
                <ChevronLeft className="size-5" />
              </Link>
              <Link href={`/products/${next.slug}`} aria-label={`${t({ en: "Next product", bn: "পরের পণ্য" })}: ${t(next.title)}`} className={pager}>
                <ChevronRight className="size-5" />
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="wrap grid gap-x-9 gap-y-8 pt-7 md:grid-cols-2 lg:pt-9 xl:grid-cols-[minmax(0,450px)_minmax(0,1fr)_290px]">
        {/* Photos */}
        <div className="min-w-0">
          <div className="relative aspect-square border border-line bg-white print:max-w-[300px]">
            <Image
              key={current.src}
              src={current.src}
              alt={t(product.title)}
              fill
              priority
              sizes="(min-width: 1280px) 450px, (min-width: 768px) 48vw, 100vw"
              className={current.cover ? "object-cover" : "object-contain p-6 sm:p-8"}
            />
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label={t({ en: "Enlarge photo", bn: "ছবি বড় করুন" })}
              className="no-print absolute bottom-3 right-3 grid size-11 place-items-center rounded-full bg-white text-ink shadow-[0_0_6px_rgb(30_45_10/0.28)] hover:text-brand"
            >
              <Maximize2 className="size-[18px]" strokeWidth={1.8} />
            </button>
          </div>
          {gallery.length > 1 && (
            <div className="no-print mt-3 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShown((at - 1 + gallery.length) % gallery.length)}
                aria-label={t({ en: "Previous photo", bn: "আগের ছবি" })}
                className={`${arrow} -ml-3 shrink-0`}
              >
                <ChevronLeft className="size-6" strokeWidth={1.6} />
              </button>
              <ul className="no-scrollbar flex min-w-0 grow gap-2 overflow-x-auto p-[2px]">
                {gallery.map((g, i) => (
                  <li key={g.src} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setShown(i)}
                      aria-label={`${t({ en: "Photo", bn: "ছবি" })} ${i + 1}`}
                      aria-current={i === at}
                      className="relative block size-[68px] border border-line bg-white hover:border-quiet aria-[current=true]:border-2 aria-[current=true]:border-lime-dark"
                    >
                      <Image src={g.src} alt="" fill sizes="68px" className={g.cover ? "object-cover" : "object-contain p-1"} />
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => setShown((at + 1) % gallery.length)}
                aria-label={t({ en: "Next photo", bn: "পরের ছবি" })}
                className={`${arrow} -mr-3 shrink-0`}
              >
                <ChevronRight className="size-6" strokeWidth={1.6} />
              </button>
            </div>
          )}
        </div>

        {/* Facts */}
        <div className="min-w-0">
          <h1 className="text-[27px] font-bold leading-[1.18] text-ink sm:text-[32px]">{t(product.title)}</h1>
          <p className="mt-4 text-[16px] leading-[1.6]">{t(product.shortDescription)}</p>
          <dl className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] border-t border-line text-[15px] [&>*]:border-b [&>*]:border-line [&>*]:py-[10px] [&>dt]:pr-6">
            <dt className={term}>{t({ en: "Model", bn: "মডেল" })}</dt>
            <dd>{product.model}</dd>
            <dt className={term}>{t({ en: "Brand", bn: "ব্র্যান্ড" })}</dt>
            <dd>{product.brand}</dd>
            {product.certifications.length > 0 && (
              <>
                <dt className={term}>{t({ en: "Standards", bn: "মানদণ্ড" })}</dt>
                <dd>{product.certifications.join(", ")}</dd>
              </>
            )}
            <dt className={term}>{t({ en: "Availability", bn: "সরবরাহ" })}</dt>
            <dd className="font-semibold text-brand-dark">{t(stock)}</dd>
          </dl>
        </div>

        {/* Order box */}
        <div className="no-print md:col-span-2 xl:col-span-1">
          <section
            aria-labelledby="order-title"
            className="border-2 border-lime-dark p-5 md:max-xl:grid md:max-xl:grid-cols-2 md:max-xl:items-center md:max-xl:gap-x-9 xl:sticky xl:top-[84px]"
          >
            <div>
              <h2 id="order-title" className="text-[22px] font-bold text-ink">
                {t({ en: "Price on request", bn: "দর জেনে নিন" })}
              </h2>
              <p className="mt-1 text-[15px] leading-[1.5]">
                {t({
                  en: "Tell us how many you need and we will quote a wholesale rate.",
                  bn: "কত পরিমাণ লাগবে জানান, আমরা পাইকারি দর জানাব।",
                })}
              </p>
              <div className="mt-4 flex gap-2">
                <div className="flex h-[46px] min-w-0 grow overflow-hidden rounded-full border-2 border-[#c3cab7] focus-within:border-brand">
                  <button
                    type="button"
                    onClick={() => setAmount((n) => Math.max(1, n - 1))}
                    disabled={amount <= 1}
                    aria-label={t({ en: "Fewer", bn: "কমান" })}
                    className={stepper}
                  >
                    <Minus className="size-4" />
                  </button>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={amount}
                    onChange={(e) => setAmount(Math.min(99999, Number(e.target.value.replace(/\D/g, "")) || 1))}
                    onFocus={(e) => e.target.select()}
                    aria-label={t({ en: "Quantity", bn: "পরিমাণ" })}
                    className="w-full min-w-[40px] text-center text-[16px] font-semibold text-ink outline-none focus:bg-brand-wash"
                  />
                  <button
                    type="button"
                    onClick={() => setAmount((n) => n + 1)}
                    aria-label={t({ en: "More", bn: "বাড়ান" })}
                    className={stepper}
                  >
                    <Plus className="size-4" />
                  </button>
                </div>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  aria-label={t({ en: "Unit", bn: "একক" })}
                  className="field w-[104px] shrink-0 pl-4 pr-8 [background-position:right_10px_center]"
                >
                  {UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {t(u.label)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-3 md:max-xl:mt-0">
              <AddToQuoteButton product={product} quantity={quantity} className="min-h-[46px] w-full text-[14px]" />
              <WhatsAppButton
                product={product}
                quantity={quantity}
                label={t({ en: "Ask on WhatsApp", bn: "হোয়াটসঅ্যাপে জানুন" })}
                className="mt-[10px] min-h-[46px] w-full text-[14px]"
              />
              <div className="mt-3 flex flex-wrap justify-between gap-x-4 text-[14px] font-semibold text-brand-dark">
                <button
                  type="button"
                  onClick={() => setIsCallModalOpen(true)}
                  className="flex min-h-10 items-center gap-2 hover:underline hover:underline-offset-3"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {t({ en: "Call to order", bn: "কল করে অর্ডার" })}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex min-h-10 items-center gap-2 hover:underline hover:underline-offset-3"
                >
                  <Printer className="size-4" aria-hidden="true" />
                  {t({ en: "Print sheet", bn: "প্রিন্ট" })}
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="wrap mt-12 lg:mt-14 print:mt-6">
        <div className="no-print">
          <TabHeading
            group={GROUP}
            title={t({ en: "Details", bn: "বিস্তারিত" })}
            tabs={tabs}
            active={tab}
            onChange={setTab}
            arrows={false}
          />
        </div>

        {/* On paper, features and specifications print one after the other. */}
        <div {...panel("features")} className={tab === "features" ? "" : "hidden print:block"}>
          <ul className="grid gap-x-12 gap-y-4 text-[16px] md:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex gap-3">
                <Check className="mt-[3px] size-5 shrink-0 text-brand" strokeWidth={2} aria-hidden="true" />
                <span className="min-w-0">
                  <Feature text={f} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {specs.length > 0 && (
          <div {...panel("specs")} className={`print:mt-6 ${tab === "specs" ? "" : "hidden print:block"}`}>
            <table className="w-full max-w-[860px] text-left text-[16px] [overflow-wrap:anywhere]">
              <tbody>
                {specs.map(([key, value]) => (
                  <tr key={key} className="border-b border-line align-top first:border-t">
                    <th scope="row" className="w-[36%] py-3 pr-4 font-semibold text-ink">
                      {key.replace(/([a-z])([A-Z])/g, "$1 $2")}
                    </th>
                    <td className="py-3">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div {...panel("ordering")} className={`no-print max-w-[760px] space-y-3 text-[16px] ${tab === "ordering" ? "" : "hidden"}`}>
          <p>
            {t({
              en: "Add this and anything else you need to your quote list, then send the list once. We reply with one quotation for everything on it.",
              bn: "এই পণ্য ও আপনার প্রয়োজনীয় বাকি সব কোটেশন লিস্টে যোগ করে একবারে পাঠান। সবকিছুর জন্য আমরা একটি কোটেশন দিই।",
            })}
          </p>
          <p>
            {t({
              en: "For tenders and purchase committees we can show samples or datasheets before you order. Another brand or size can be sourced if you send the model number or a photo.",
              bn: "টেন্ডার ও ক্রয় কমিটির জন্য অর্ডারের আগে নমুনা বা ডেটাশিট দেখানো যায়। অন্য ব্র্যান্ড বা সাইজ লাগলে মডেল নম্বর বা ছবি পাঠান।",
            })}
          </p>
          <p>
            {t({ en: "Sales office", bn: "সেলস অফিস" })}:{" "}
            <a href={`tel:${COMPANY_INFO.phonePrimaryRaw}`} className="text-link font-semibold">
              {COMPANY_INFO.phonePrimary}
            </a>
            , {t({ en: "Saturday to Thursday, 9 AM to 8 PM", bn: "শনি থেকে বৃহস্পতি, সকাল ৯টা – রাত ৮টা" })}
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="no-print wrap mt-14 lg:mt-[72px]">
          <SectionHeading
            title={t({ en: "Related products", bn: "সম্পর্কিত পণ্য" })}
            href={catalogueHref(product.divisionId)}
            linkLabel={t({ en: "See all", bn: "সব দেখুন" })}
          />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
            {related.map((p, i) => (
              <li key={p.id} className={`min-w-0 ${i === 4 ? "max-lg:hidden" : i === 3 ? "sm:max-lg:hidden" : ""}`}>
                <ProductCard product={p} sizes="(min-width: 1024px) 220px, 48vw" />
              </li>
            ))}
          </ul>
        </section>
      )}

      <Sheet open={zoomed} onClose={() => setZoomed(false)} side="full" title={t(product.title)}>
        <div className="relative min-h-0 grow bg-white">
          <Image src={current.src} alt={t(product.title)} fill sizes="100vw" className="object-contain p-3" />
        </div>
      </Sheet>
    </div>
  );
}
