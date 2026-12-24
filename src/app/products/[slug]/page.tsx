"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  Minus,
  Phone,
  Plus,
  Printer,
} from "lucide-react";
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
import { ProductCard, ProductPills } from "@/components/products/ProductCard";
import { Logo } from "@/components/layout/Header";

const UNITS = [
  { id: "pcs", label: { en: "pieces", bn: "পিস" } },
  { id: "pairs", label: { en: "pairs", bn: "জোড়া" } },
  { id: "box", label: { en: "boxes", bn: "বক্স" } },
  { id: "carton", label: { en: "cartons", bn: "কার্টন" } },
];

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

  const productId = product?.id;
  useEffect(() => {
    setShown(0);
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
    ].slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="wrap pt-[10px]">
        <div className="card px-6 py-20 text-center">
          <h1 className="text-[26px] font-medium text-ink">
            {t({ en: "We could not find that product", bn: "পণ্যটি পাওয়া যায়নি" })}
          </h1>
          <Link href="/products" className="btn btn-brand mt-6">
            {t({ en: "See all products", bn: "সকল পণ্য দেখুন" })}
          </Link>
        </div>
      </div>
    );
  }

  const division = getDivisionById(product.divisionId);
  const sub = division?.subcategories.find((s) => s.id === product.subcategoryId);
  const gallery = productGallery(product);
  const current = gallery[Math.min(shown, gallery.length - 1)];
  const unitLabel = UNITS.find((u) => u.id === unit)!.label;
  const quantity = `${amount} ${t(unitLabel)}`;
  const features =
    lang === "bn" && product.features.bn.length > 0 ? product.features.bn : product.features.en;

  const siblings = products.filter((p) => p.divisionId === product.divisionId);
  const at = siblings.findIndex((p) => p.id === product.id);
  const previous = siblings[(at - 1 + siblings.length) % siblings.length];
  const next = siblings[(at + 1) % siblings.length];

  const stock = {
    in_stock: { en: "In stock", bn: "স্টকে আছে" },
    available_bulk: { en: "Available for bulk order", bn: "বাল্ক অর্ডারে পাওয়া যায়" },
    custom_sourcing: { en: "Supplied to order", bn: "অর্ডারে সরবরাহ করা হয়" },
  }[product.status];

  const pager = "grid size-9 place-items-center rounded-full text-ink hover:bg-brand-tint hover:text-brand";
  const stepper = "grid w-10 place-items-center text-ink hover:bg-brand-tint hover:text-brand disabled:text-[#b6c0d0]";

  return (
    <div className="bg-white pb-2 print:pb-0">
      <div className="mb-6 hidden items-center justify-between border-b border-line pb-4 print:flex">
        <Logo className="h-12 w-auto" />
        <p className="text-right text-[12px] leading-snug">
          {COMPANY_INFO.phonePrimary}, {COMPANY_INFO.phoneSales}
          <br />
          {COMPANY_INFO.email}
          <br />
          {t(COMPANY_INFO.address)}
        </p>
      </div>

      <div className="wrap">
        <div className="no-print flex items-start justify-between gap-4 py-4 sm:py-5">
          <Breadcrumb
            items={[
              { label: t({ en: "Home", bn: "হোম" }), href: "/" },
              ...(division ? [{ label: t(categoryLabel(division.id)), href: catalogueHref(division.id) }] : []),
              ...(division && sub ? [{ label: t(sub.name), href: catalogueHref(division.id, sub.id) }] : []),
              { label: t(product.title) },
            ]}
            className="min-w-0 pt-[5px]"
          />
          <div className="hidden shrink-0 items-center md:flex">
            <Link href={`/products/${previous.slug}`} aria-label={`${t({ en: "Previous", bn: "আগের" })}: ${t(previous.title)}`} className={pager}>
              <ChevronLeft className="size-[18px]" />
            </Link>
            <Link href={catalogueHref(product.divisionId)} aria-label={t({ en: "Back to category", bn: "বিভাগে ফিরে যান" })} className={pager}>
              <LayoutGrid className="size-4" />
            </Link>
            <Link href={`/products/${next.slug}`} aria-label={`${t({ en: "Next", bn: "পরের" })}: ${t(next.title)}`} className={pager}>
              <ChevronRight className="size-[18px]" />
            </Link>
          </div>
        </div>

        <div className="grid gap-x-8 gap-y-7 md:grid-cols-2 xl:gap-x-10">
          {/* Photos */}
          <div className="flex min-w-0 flex-col-reverse gap-[10px] xl:flex-row">
            {gallery.length > 1 && (
              <ul className="no-scrollbar no-print flex shrink-0 gap-[10px] overflow-x-auto xl:w-[108px] xl:flex-col">
                {gallery.map((g, i) => (
                  <li key={g.src} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setShown(i)}
                      aria-label={`${t({ en: "Photo", bn: "ছবি" })} ${i + 1}`}
                      aria-current={g === current}
                      className="relative block size-[74px] overflow-hidden rounded-card border border-line bg-white opacity-75 hover:opacity-100 aria-[current=true]:border-2 aria-[current=true]:border-brand aria-[current=true]:opacity-100 xl:size-[108px]"
                    >
                      <Image src={g.src} alt="" fill sizes="110px" className={g.cover ? "object-cover" : "object-contain p-1"} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="relative aspect-square grow overflow-hidden rounded-card border border-line bg-white print:max-w-[320px]">
              <Image
                key={current.src}
                src={current.src}
                alt={t(product.title)}
                fill
                priority
                sizes="(min-width: 768px) 48vw, 100vw"
                className={current.cover ? "object-cover" : "object-contain p-4 sm:p-7"}
              />
              <ProductPills product={product} className="no-print absolute left-4 top-4" />
              <button
                type="button"
                onClick={() => setZoomed(true)}
                aria-label={t({ en: "Enlarge photo", bn: "ছবি বড় করুন" })}
                className="no-print absolute bottom-4 left-4 grid size-11 place-items-center rounded-full bg-white text-ink shadow-[0_1px_8px_rgb(15_30_70/0.2)] hover:text-brand"
              >
                <Maximize2 className="size-[18px]" strokeWidth={1.8} />
              </button>
            </div>
          </div>

          {/* Details */}
          <div>
            <h1 className="text-[24px] font-medium leading-[1.25] text-ink sm:text-[29px]">
              {t(product.title)}
            </h1>
            <ul className="mt-5 list-disc space-y-[11px] pl-[17px] marker:text-ink">
              {features.map((f) => (
                <li key={f}>
                  <Feature text={f} />
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
              <dt className="font-semibold text-ink">{t({ en: "Model:", bn: "মডেল:" })}</dt>
              <dd>{product.model}</dd>
              <dt className="font-semibold text-ink">{t({ en: "Brand:", bn: "ব্র্যান্ড:" })}</dt>
              <dd>{product.brand}</dd>
              <dt className="font-semibold text-ink">{t({ en: "Supply:", bn: "সরবরাহ:" })}</dt>
              <dd>{t(stock)}</dd>
            </dl>

            <p className="mt-5 text-[26px] font-semibold leading-tight text-brand sm:text-[30px]">
              {t({ en: "Price on request", bn: "দর জেনে নিন" })}
            </p>
            <p className="mt-1 text-[14px]">
              {t({ en: "Tell us how many you need and we will quote a wholesale rate.", bn: "কত পরিমাণ লাগবে জানান, আমরা পাইকারি দর জানাব।" })}
            </p>

            <div className="no-print">
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-[44px] overflow-hidden rounded-btn border border-[#cfd6e1]">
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
                    className="w-16 border-x border-[#cfd6e1] text-center font-semibold text-ink outline-none focus:bg-brand-wash"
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
                  className="field w-auto min-w-[120px]"
                >
                  {UNITS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {t(u.label)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-[14px] grid gap-[10px] sm:grid-cols-2">
                <AddToQuoteButton product={product} quantity={quantity} className="min-h-[46px] text-[14px]" />
                <WhatsAppButton
                  product={product}
                  quantity={quantity}
                  label={t({ en: "Ask on WhatsApp", bn: "হোয়াটসঅ্যাপে জানুন" })}
                  className="min-h-[46px] text-[14px]"
                />
                <button type="button" onClick={() => setIsCallModalOpen(true)} className="btn btn-tint min-h-[46px] text-[14px]">
                  <Phone className="size-4" />
                  {t({ en: "Call to order", bn: "কল করে অর্ডার" })}
                </button>
                <button type="button" onClick={() => window.print()} className="btn btn-line min-h-[46px] text-[14px]">
                  <Printer className="size-4" />
                  {t({ en: "Print spec sheet", bn: "স্পেক শিট প্রিন্ট" })}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-x-12 gap-y-9 border-t border-line pt-9 lg:grid-cols-[1fr_1.15fr] print:mt-6 print:pt-5">
          <section className="min-w-0">
            <h2 className="text-[20px] font-semibold text-ink">{t({ en: "Description", bn: "বিবরণ" })}</h2>
            <p className="mt-3">{t(product.shortDescription)}</p>
            {product.certifications.length > 0 && (
              <>
                <h3 className="mt-6 text-[16px] font-semibold text-ink">
                  {t({ en: "Standards and ratings", bn: "মানদণ্ড ও রেটিং" })}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {product.certifications.map((c) => (
                    <li key={c} className="rounded-full bg-brand-tint px-4 py-[6px] text-[14px] text-brand-dark">
                      {c}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
          {product.specs && Object.keys(product.specs).length > 0 && (
            <section className="min-w-0">
              <h2 className="text-[20px] font-semibold text-ink">{t({ en: "Specifications", bn: "স্পেসিফিকেশন" })}</h2>
              <table className="mt-3 w-full text-left text-[15px] [overflow-wrap:anywhere]">
                <tbody>
                  {Object.entries(product.specs).map(([key, value]) => (
                    <tr key={key} className="align-top odd:bg-brand-wash">
                      <th scope="row" className="w-[38%] px-4 py-[10px] font-semibold text-ink">
                        {key.replace(/([a-z])([A-Z])/g, "$1 $2")}
                      </th>
                      <td className="px-4 py-[10px]">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
        </div>
      </div>

      <section className="no-print mt-12 bg-page pt-9">
        <div className="wrap">
          <SectionHeading title={t({ en: "Related products", bn: "সম্পর্কিত পণ্য" })} />
          <ul className="grid grid-cols-2 gap-[10px] sm:gap-5 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Sheet open={zoomed} onClose={() => setZoomed(false)} side="full" title={t(product.title)}>
        <div className="relative min-h-0 grow bg-white">
          <Image src={current.src} alt={t(product.title)} fill sizes="100vw" className="object-contain p-3" />
        </div>
      </Sheet>
    </div>
  );
}
