import { useState, useEffect, useCallback, useRef } from "react";
import { Search, Heart, ChevronDown, ChevronUp, X, Menu, ShoppingBag, ArrowRight } from "lucide-react";
import ImageWithFallback from "@/app/components/figma/ImageWithFallback";
import image1 from "@/imports/image-1.png";
import image2 from "@/imports/image-2.png";
import image3 from "@/imports/image-3.png";

// ─── Analytics (privacy-first event hooks) ───────────────────────────────────
function trackEvent(name: string, props?: Record<string, string>) {
  try {
    if (typeof window !== "undefined" && (window as any).plausible) {
      (window as any).plausible(name, { props });
    }
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", name, props);
    }
  } catch {}
}

// ─── Design Tokens ────────────────────────────────────────────────────────────
const tokens = {
  stone: "#D9CFC1",
  charcoal: "#14120F",
  brass: "#B8935A",
  espresso: "#3B2A20",
  ivory: "#F5F0E8",
};

// ─── Beadwork Motif (signature element) ──────────────────────────────────────
function BeadworkMotif({ count = 12, animate = false }: { count?: number; animate?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(!animate);

  useEffect(() => {
    if (!animate) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animate]);

  return (
    <div
      ref={ref}
      role="presentation"
      aria-hidden="true"
      style={{
        display: "flex",
        gap: "8px",
        alignItems: "center",
        marginBottom: "24px",
        overflow: "hidden",
      }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          style={{
            width: "8px",
            height: "8px",
            background: tokens.brass,
            transform: "rotate(45deg)",
            flexShrink: 0,
            opacity: visible ? (i % 3 === 1 ? 0.5 : 1) : 0,
            transition: visible
              ? `opacity 0.4s ease ${i * 40}ms, transform 0.4s ease ${i * 40}ms`
              : "none",
          }}
        />
      ))}
    </div>
  );
}

// ─── Button Components ────────────────────────────────────────────────────────
function BrassButton({
  children,
  onClick,
  type = "button",
  style,
  loading = false,
  disabled = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  style?: React.CSSProperties;
  loading?: boolean;
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      style={{
        background: disabled ? "rgba(184,147,90,0.4)" : tokens.brass,
        color: tokens.charcoal,
        border: "none",
        padding: "14px 32px",
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 600,
        fontSize: "12px",
        letterSpacing: "0.12em",
        textTransform: "uppercase" as const,
        cursor: disabled ? "not-allowed" : "pointer",
        minHeight: "44px",
        minWidth: "44px",
        transition: "opacity 0.2s ease, background 0.2s ease",
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        ...style,
      }}
      onMouseEnter={(e) => { if (!disabled && !loading) (e.currentTarget as HTMLButtonElement).style.opacity = "0.85"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
    >
      {loading && (
        <span
          style={{
            width: "12px",
            height: "12px",
            border: `2px solid ${tokens.charcoal}`,
            borderTopColor: "transparent",
            borderRadius: "50%",
            display: "inline-block",
            animation: "spin 0.7s linear infinite",
          }}
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
}

function GhostButton({
  children,
  onClick,
  dark = false,
  style,
  type = "button",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  dark?: boolean;
  style?: React.CSSProperties;
  type?: "button" | "submit" | "reset";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      style={{
        background: "transparent",
        color: dark ? tokens.charcoal : tokens.ivory,
        border: `1px solid ${dark ? tokens.charcoal : tokens.ivory}`,
        padding: "13px 32px",
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 500,
        fontSize: "12px",
        letterSpacing: "0.12em",
        textTransform: "uppercase" as const,
        cursor: "pointer",
        minHeight: "44px",
        minWidth: "44px",
        transition: "all 0.25s ease",
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        ...style,
      }}
      onMouseEnter={(e) => {
        const btn = e.currentTarget as HTMLButtonElement;
        btn.style.background = dark ? tokens.charcoal : tokens.ivory;
        btn.style.color = dark ? tokens.ivory : tokens.charcoal;
      }}
      onMouseLeave={(e) => {
        const btn = e.currentTarget as HTMLButtonElement;
        btn.style.background = "transparent";
        btn.style.color = dark ? tokens.charcoal : tokens.ivory;
      }}
    >
      {children}
    </button>
  );
}

// ─── Utility Components ───────────────────────────────────────────────────────
function SectionLabel({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      style={{
        fontFamily: "'Montserrat', sans-serif",
        fontWeight: 600,
        fontSize: "11px",
        letterSpacing: "0.2em",
        textTransform: "uppercase" as const,
        color: tokens.brass,
        marginBottom: "16px",
        marginTop: 0,
        opacity: light ? 0.9 : 1,
      }}
    >
      {children}
    </p>
  );
}

// ─── Modal Backdrop ───────────────────────────────────────────────────────────
function Modal({
  open,
  onClose,
  children,
  label,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  label: string;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(20,18,15,0.88)",
          backdropFilter: "blur(4px)",
        }}
        aria-hidden="true"
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          background: tokens.ivory,
          maxWidth: "640px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: tokens.charcoal,
            minWidth: "44px",
            minHeight: "44px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1,
          }}
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </div>
  );
}

// ─── Drawer Component ─────────────────────────────────────────────────────────
function Drawer({
  open,
  onClose,
  side = "right",
  children,
  label,
}: {
  open: boolean;
  onClose: () => void;
  side?: "right" | "left";
  children: React.ReactNode;
  label: string;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        pointerEvents: open ? "auto" : "none",
      }}
    >
      <div
        onClick={onClose}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(20,18,15,0.7)",
          opacity: open ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
        aria-hidden="true"
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          [side]: 0,
          width: "min(400px, 90vw)",
          background: tokens.charcoal,
          transform: open ? "translateX(0)" : side === "right" ? "translateX(100%)" : "translateX(-100%)",
          transition: "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
          overflowY: "auto",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: tokens.ivory,
            minWidth: "44px",
            minHeight: "44px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </div>
  );
}

// ─── Hero Slides ──────────────────────────────────────────────────────────────
const heroSlides = [
  {
    src: image2,
    caption: "The Art of the Senator",
    sub: "Hand-embroidered, tailored to presence",
    alt: "Model wearing black embroidered senator wear with beaded cap against the 365 Fashion Africa signage wall",
  },
  {
    src: image3,
    caption: "White Agbada, Uncompromised",
    sub: "Aso oke cotton, finished over fourteen hours",
    alt: "Full-length white agbada displayed in the 365 Fashion Africa showroom with mannequins in tailored suits",
  },
  {
    src: image1,
    caption: "Heritage Knitwear",
    sub: "Seasonal stripe, woven in West Africa",
    alt: "Interior of the 365 Fashion Africa showroom showing premium menswear collection against stone walls",
  },
];

// ─── Collections Data ─────────────────────────────────────────────────────────
const collections = [
  { name: "Senator Wear", price: "from ₦85,000", img: image2, anchor: "#collections" },
  { name: "Agbada", price: "from ₦120,000", img: image3, anchor: "#collections" },
  { name: "Kaftans", price: "from ₦65,000", img: image1, anchor: "#collections" },
  { name: "Suits & Blazers", price: "from ₦150,000", img: image2, anchor: "#collections" },
  { name: "Footwear", price: "from ₦45,000", img: image3, anchor: "#collections" },
  { name: "Accessories", price: "from ₦12,000", img: image1, anchor: "#collections" },
];

// ─── New Arrivals Data ────────────────────────────────────────────────────────
const newArrivals = [
  {
    img: image2,
    name: "Black Embroidered Senator",
    craft: "Hand-stitched silk thread on aso oke cotton",
    priceNGN: 95000,
    alt: "Black embroidered senator wear with intricate silk thread detailing on aso oke cotton",
  },
  {
    img: image3,
    name: "Ivory Agbada Set",
    craft: "Three-piece in brushed aso oke, finished over twelve hours",
    priceNGN: 135000,
    alt: "Three-piece ivory agbada set in brushed aso oke fabric displayed on mannequin in the showroom",
  },
  {
    img: image1,
    name: "Stripe Knit Kaftan",
    craft: "West African woven cotton, fully lined",
    priceNGN: 72000,
    alt: "Heritage stripe knit kaftan in West African woven cotton with full lining",
  },
  {
    img: image2,
    name: "Charcoal Tailored Suit",
    craft: "English wool-blend, bespoke cut",
    priceNGN: 180000,
    alt: "Charcoal tailored suit in English wool-blend with bespoke cut, displayed in the 365 showroom",
  },
];

// ─── Testimonials Data ────────────────────────────────────────────────────────
const testimonials = [
  {
    quote: "The senator wear I had made for my daughter's wedding was impeccable. The embroidery alone took my breath away.",
    author: "Emeka O., Lagos",
  },
  {
    quote: "I have worn bespoke suits from London and Milan. The craftsmanship here is equal in quality and far more personal.",
    author: "Chidi A., Abuja",
  },
  {
    quote: "365 dressed me for my father's burial and my youngest son's naming. They understand what these moments mean.",
    author: "Femi B., Port Harcourt",
  },
];

const pressItems = [
  { outlet: "Guardian Nigeria", quote: "A new standard for African luxury menswear", year: "2024" },
  { outlet: "Vanguard Style", quote: "The Lagos boutique redefining the senator silhouette", year: "2023" },
];

// ─── FAQ Data ─────────────────────────────────────────────────────────────────
const faqs = [
  { q: "How long does a bespoke garment take?", a: "3 to 4 weeks from first fitting to delivery for fully custom pieces. Ready-to-wear items ship within 2 to 3 business days." },
  { q: "Do you ship outside Nigeria?", a: "Yes, to the UK, US, and Canada. International shipping times are 7 to 14 business days. Duties and import taxes apply at the destination country and are the buyer's responsibility." },
  { q: "What is your returns policy?", a: "Ready-to-wear items may be returned within 7 days of delivery provided they are unworn and in original packaging. Bespoke garments are non-refundable as they are made to your specific measurements." },
  { q: "How do I care for embroidered and aso oke fabrics?", a: "Dry clean only. Store folded in the provided garment bag, never hung, to preserve the weave structure. Keep away from direct sunlight to prevent colour shift in the embroidery thread." },
  { q: "Can I see the fabric before committing to a garment?", a: "Yes. Fabric swatches are available at the showroom during any visit, or we can post a swatch pack on request for clients outside Lagos." },
  { q: "What payment methods do you accept?", a: "Bank transfer, Paystack, Flutterwave, and cash at the showroom. For international orders, we accept card payments via Paystack and wire transfer." },
  { q: "Do you offer gift cards or vouchers?", a: "Yes. Gift vouchers in denominations from ₦25,000 upward are available in-store and by request." },
  { q: "Can alterations be made after delivery?", a: "Minor alterations within 30 days of delivery are included at no charge. Major resizing is quoted separately." },
];

// ─── Currency Formatter ───────────────────────────────────────────────────────
function formatPrice(priceNGN: number, currency: "NGN" | "USD"): string {
  if (currency === "NGN") return `₦${priceNGN.toLocaleString()}`;
  const usd = Math.round(priceNGN / 1620);
  return `$${usd.toLocaleString()}`;
}

// ─── Legal Content ────────────────────────────────────────────────────────────
const legalContent = {
  returns: {
    title: "Returns & Exchange Policy",
    content: `Ready-to-wear items may be returned within 7 days of delivery. Items must be unworn, unaltered, and in their original packaging with all tags attached. Bespoke and made-to-measure garments are non-refundable as they are constructed to individual measurements.\n\nTo initiate a return, contact us at hello@365fashionafrica.com with your order reference and reason for return. We will respond within 2 business days with return instructions.\n\nRefunds are processed to the original payment method within 7 to 10 business days of receiving the returned item. Shipping costs for returns are the customer's responsibility unless the item is defective or incorrect.\n\nExchanges for a different size in the same garment (where stock permits) carry no additional shipping charge on the replacement item within Nigeria.`,
  },
  privacy: {
    title: "Privacy Policy",
    content: `365 Fashion Africa collects only the personal information necessary to process orders and fitting appointments: name, contact details, measurements, and payment information. We do not sell, share, or rent this data to third parties.\n\nPayment processing is handled by Paystack and Flutterwave, both PCI-DSS compliant. We do not store card details on our servers.\n\nMeasurement records are kept securely and used solely to fulfil future orders for the same client. You may request deletion of your records at any time by contacting hello@365fashionafrica.com.\n\nAnalytics data (aggregate, anonymised) may be collected to understand how visitors use the site. No cookies are required for this and no data is shared with advertising networks.\n\nBy placing an order or booking a fitting, you consent to this policy. This policy was last updated July 2026.`,
  },
  terms: {
    title: "Terms of Service",
    content: `By using this website or placing an order with 365 Fashion Africa, you agree to the following terms.\n\nOrders are confirmed once payment is received in full. Bespoke commissions require a 50% deposit at the first fitting with the balance due at delivery.\n\nWe reserve the right to refuse or cancel orders at our discretion, in which case a full refund is issued within 5 business days.\n\nProduct photography represents garments as accurately as possible. Slight colour variation due to monitor calibration is not grounds for a return.\n\nAll garments remain the intellectual property of 365 Fashion Africa. Commercial reproduction of our designs without written consent is prohibited.\n\nDisputes are governed by the laws of the Federal Republic of Nigeria. Complaints should be directed to hello@365fashionafrica.com in the first instance.`,
  },
};

// ─── App Component ────────────────────────────────────────────────────────────
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState<typeof newArrivals[0] | null>(null);
  const [legalModal, setLegalModal] = useState<"returns" | "privacy" | "terms" | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlistItems, setWishlistItems] = useState<typeof newArrivals>([]);

  // Form states
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", garmentType: "", date: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const nextSlide = useCallback(() => {
    setActiveSlide((s) => (s + 1) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(nextSlide, 5500);
    return () => clearInterval(timer);
  }, [nextSlide, prefersReducedMotion]);

  const fadeDuration = prefersReducedMotion ? "0ms" : "900ms";

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    trackEvent("booking_request", { garment_type: formData.garmentType });
    await new Promise((r) => setTimeout(r, 1200));
    setFormStatus("success");
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterStatus("submitting");
    trackEvent("newsletter_signup");
    await new Promise((r) => setTimeout(r, 900));
    setNewsletterStatus("success");
  };

  const toggleWishlist = (item: typeof newArrivals[0]) => {
    setWishlistItems((prev) => {
      const exists = prev.find((w) => w.name === item.name);
      return exists ? prev.filter((w) => w.name !== item.name) : [...prev, item];
    });
  };

  const navLinks = ["Senator Wear", "Agbada", "Kaftans", "Suits & Blazers", "Footwear", "Accessories"];

  const linkStyle: React.CSSProperties = {
    fontFamily: "'Montserrat', sans-serif",
    fontSize: "11px",
    fontWeight: 500,
    letterSpacing: "0.1em",
    color: tokens.ivory,
    textDecoration: "none",
    textTransform: "uppercase",
    opacity: 0.85,
    display: "block",
    minHeight: "44px",
    lineHeight: "44px",
    whiteSpace: "nowrap",
  };

  const iconBtnStyle: React.CSSProperties = {
    background: "none",
    border: "none",
    cursor: "pointer",
    color: tokens.ivory,
    minWidth: "44px",
    minHeight: "44px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: tokens.charcoal, background: tokens.ivory, overflowX: "hidden" }}>
      {/* ─── Spinner keyframe ──────────────────────────────────────────────── */}
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 1023px) {
          .desktop-nav { display: none !important; }
          .currency-toggle { display: none !important; }
        }
        @media (min-width: 1024px) {
          .mobile-only { display: none !important; }
        }
        @media (max-width: 767px) {
          .hero-text { left: 24px !important; right: 24px !important; bottom: 48px !important; }
          .section-pad { padding: 80px 24px !important; }
          .grid-2col { grid-template-columns: 1fr !important; }
          .grid-3col { grid-template-columns: 1fr !important; }
          .grid-4col { grid-template-columns: 1fr 1fr !important; }
          .grid-6col { grid-template-columns: 1fr 1fr !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .grid-3col { grid-template-columns: 1fr 1fr !important; }
          .grid-4col { grid-template-columns: 1fr 1fr !important; }
          .grid-6col { grid-template-columns: repeat(3, 1fr) !important; }
          .section-pad { padding: 100px 48px !important; }
          .hero-text { left: 48px !important; right: 48px !important; }
        }
        table { width: 100%; }
        @media (max-width: 767px) {
          table { font-size: 12px !important; }
          td, th { padding: 12px 10px !important; }
        }
      `}</style>

      {/* ─── 1. Sticky Header ──────────────────────────────────────────────── */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: scrolled ? tokens.charcoal : "transparent",
          transition: prefersReducedMotion ? "none" : "background 0.4s ease",
          padding: "0 40px",
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
        role="banner"
      >
        {/* Logo */}
        <a href="#hero" style={{ display: "flex", alignItems: "baseline", gap: "8px", textDecoration: "none" }} aria-label="365 Fashion Africa — home">
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", fontWeight: 600, color: tokens.brass, lineHeight: 1 }}>365</span>
          <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", fontWeight: 500, letterSpacing: "0.2em", color: tokens.ivory, textTransform: "uppercase" }}>FASHION AFRICA</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="desktop-nav">
          <ul style={{ display: "flex", gap: "28px", listStyle: "none", margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href="#collections"
                  style={linkStyle}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.85"; }}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Header Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          {/* Currency toggle — desktop only */}
          <button
            onClick={() => setCurrency((c) => (c === "NGN" ? "USD" : "NGN"))}
            className="currency-toggle"
            aria-label={`Switch to ${currency === "NGN" ? "USD" : "NGN"}`}
            style={{
              ...iconBtnStyle,
              fontFamily: "'Montserrat', sans-serif",
              fontSize: "10px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              color: tokens.brass,
              padding: "0 8px",
              minWidth: "auto",
            }}
          >
            {currency === "NGN" ? "₦ NGN" : "$ USD"}
          </button>

          <button aria-label="Search" onClick={() => setSearchOpen(true)} style={iconBtnStyle}>
            <Search size={18} />
          </button>
          <button
            aria-label={`Wishlist${wishlistItems.length > 0 ? ` (${wishlistItems.length} items)` : ""}`}
            onClick={() => { setWishlistOpen(true); trackEvent("wishlist_open"); }}
            style={iconBtnStyle}
          >
            <Heart size={18} fill={wishlistItems.length > 0 ? tokens.brass : "none"} color={wishlistItems.length > 0 ? tokens.brass : tokens.ivory} />
            {wishlistItems.length > 0 && (
              <span style={{ position: "absolute", top: "8px", right: "6px", width: "14px", height: "14px", background: tokens.brass, borderRadius: "50%", fontSize: "9px", fontWeight: 700, color: tokens.charcoal, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Montserrat', sans-serif" }}>
                {wishlistItems.length}
              </span>
            )}
          </button>
          <GhostButton style={{ fontSize: "11px", padding: "10px 20px" }} onClick={() => document.getElementById("bespoke")?.scrollIntoView({ behavior: "smooth" })}>
            Book a Fitting
          </GhostButton>
          {/* Hamburger — mobile only */}
          <button
            className="mobile-only"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((o) => !o)}
            style={{ ...iconBtnStyle, marginLeft: "4px" }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* ─── Mobile Nav Drawer ─────────────────────────────────────────────── */}
      <Drawer open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} side="right" label="Mobile navigation">
        <div style={{ padding: "80px 40px 40px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "6px", marginBottom: "48px" }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 600, color: tokens.brass }}>365</span>
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 500, letterSpacing: "0.2em", color: tokens.ivory, textTransform: "uppercase" }}>FASHION AFRICA</span>
          </div>
          <nav aria-label="Mobile navigation">
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
              {navLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#collections"
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 400, color: tokens.ivory, textDecoration: "none", display: "block", padding: "10px 0", lineHeight: 1.3 }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div style={{ marginTop: "48px", paddingTop: "32px", borderTop: `1px solid rgba(184,147,90,0.2)`, display: "flex", flexDirection: "column", gap: "16px" }}>
            <BrassButton onClick={() => { setMobileMenuOpen(false); document.getElementById("bespoke")?.scrollIntoView({ behavior: "smooth" }); }} style={{ width: "100%", justifyContent: "center" }}>
              Book a Fitting
            </BrassButton>
            <button
              onClick={() => setCurrency((c) => (c === "NGN" ? "USD" : "NGN"))}
              style={{ background: "none", border: `1px solid rgba(184,147,90,0.3)`, color: tokens.brass, padding: "12px 20px", fontFamily: "'Montserrat', sans-serif", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", minHeight: "44px" }}
            >
              Switch to {currency === "NGN" ? "$ USD" : "₦ NGN"}
            </button>
          </div>
        </div>
      </Drawer>

      {/* ─── Search Modal ──────────────────────────────────────────────────── */}
      <Modal open={searchOpen} onClose={() => { setSearchOpen(false); setSearchQuery(""); }} label="Search">
        <div style={{ padding: "48px 40px 40px" }}>
          <SectionLabel>Search</SectionLabel>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "28px", color: tokens.charcoal, margin: "0 0 24px" }}>
            Find a Garment
          </h2>
          <div style={{ display: "flex", gap: "0" }}>
            <label htmlFor="search-input" className="sr-only">Search garments</label>
            <input
              id="search-input"
              type="search"
              placeholder="Senator wear, agbada, kaftan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              style={{ flex: 1, border: `1px solid ${tokens.stone}`, borderRight: "none", padding: "12px 16px", fontFamily: "'Inter', sans-serif", fontSize: "15px", outline: "none", minHeight: "44px", background: tokens.ivory, color: tokens.charcoal }}
            />
            <BrassButton onClick={() => trackEvent("search", { query: searchQuery })} style={{ flexShrink: 0 }}>
              <Search size={16} />
            </BrassButton>
          </div>
          {searchQuery.length > 0 && (
            <div style={{ marginTop: "32px", borderTop: `1px solid ${tokens.stone}`, paddingTop: "24px" }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: tokens.charcoal, opacity: 0.6, lineHeight: 1.7 }}>
                No results for "{searchQuery}" in the current collection. Try browsing by category, or{" "}
                <a href="mailto:hello@365fashionafrica.com" style={{ color: tokens.brass, textDecoration: "none" }}>
                  contact the atelier directly
                </a>{" "}
                to enquire about a specific piece.
              </p>
            </div>
          )}
        </div>
      </Modal>

      {/* ─── Wishlist Drawer ───────────────────────────────────────────────── */}
      <Drawer open={wishlistOpen} onClose={() => setWishlistOpen(false)} side="right" label="Wishlist">
        <div style={{ padding: "72px 32px 40px" }}>
          <SectionLabel light>Wishlist</SectionLabel>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "26px", color: tokens.ivory, margin: "0 0 32px" }}>
            Saved Pieces
          </h2>
          {wishlistItems.length === 0 ? (
            <div style={{ textAlign: "center", paddingTop: "40px" }}>
              <div style={{ width: "32px", height: "32px", background: tokens.brass, transform: "rotate(45deg)", margin: "0 auto 24px" }} aria-hidden="true" />
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "20px", color: tokens.stone, lineHeight: 1.6 }}>
                Your wishlist is empty.
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: tokens.stone, opacity: 0.55, marginTop: "12px", lineHeight: 1.7 }}>
                Browse the collection and save pieces that speak to you. They will wait here until you are ready.
              </p>
              <BrassButton style={{ marginTop: "32px" }} onClick={() => { setWishlistOpen(false); document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" }); }}>
                Explore New Arrivals
              </BrassButton>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {wishlistItems.map((item) => (
                <article key={item.name} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div style={{ width: "72px", height: "96px", flexShrink: 0, overflow: "hidden" }}>
                    <ImageWithFallback src={item.img} alt={item.alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "17px", color: tokens.ivory, margin: "0 0 4px" }}>{item.name}</p>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: tokens.stone, opacity: 0.6, margin: "0 0 8px", lineHeight: 1.5 }}>{item.craft}</p>
                    <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: "13px", color: tokens.brass, margin: "0 0 12px" }}>{formatPrice(item.priceNGN, currency)}</p>
                    <button
                      onClick={() => toggleWishlist(item)}
                      style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: tokens.stone, opacity: 0.5, padding: 0, minHeight: "32px" }}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
              <div style={{ paddingTop: "24px", borderTop: `1px solid rgba(184,147,90,0.2)` }}>
                <BrassButton
                  style={{ width: "100%", justifyContent: "center" }}
                  onClick={() => {
                    const msg = `Hello, I would like to enquire about: ${wishlistItems.map((i) => i.name).join(", ")}`;
                    window.open(`https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || "2348030000365"}?text=${encodeURIComponent(msg)}`, "_blank");
                    trackEvent("whatsapp_inquiry", { items: wishlistItems.map((i) => i.name).join(",") });
                  }}
                >
                  Enquire via WhatsApp <ArrowRight size={14} />
                </BrassButton>
              </div>
            </div>
          )}
        </div>
      </Drawer>

      {/* ─── Quick View Modal ──────────────────────────────────────────────── */}
      <Modal open={!!quickViewItem} onClose={() => setQuickViewItem(null)} label={`Quick view: ${quickViewItem?.name}`}>
        {quickViewItem && (
          <div>
            <div style={{ aspectRatio: "4/3", overflow: "hidden" }}>
              <ImageWithFallback
                src={quickViewItem.img}
                alt={quickViewItem.alt}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
            </div>
            <div style={{ padding: "32px 40px 40px" }}>
              <SectionLabel>New Arrival</SectionLabel>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "28px", color: tokens.charcoal, margin: "0 0 8px" }}>
                {quickViewItem.name}
              </h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: tokens.charcoal, opacity: 0.6, margin: "0 0 16px", lineHeight: 1.65 }}>
                {quickViewItem.craft}
              </p>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: "20px", color: tokens.brass, margin: "0 0 32px" }}>
                {formatPrice(quickViewItem.priceNGN, currency)}
              </p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <BrassButton onClick={() => { toggleWishlist(quickViewItem); trackEvent("add_to_wishlist", { item: quickViewItem.name }); }}>
                  <Heart size={14} /> Save to Wishlist
                </BrassButton>
                <GhostButton
                  dark
                  onClick={() => {
                    setQuickViewItem(null);
                    document.getElementById("bespoke")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Book a Fitting
                </GhostButton>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* ─── Legal Modals ──────────────────────────────────────────────────── */}
      {(["returns", "privacy", "terms"] as const).map((key) => (
        <Modal key={key} open={legalModal === key} onClose={() => setLegalModal(null)} label={legalContent[key].title}>
          <div style={{ padding: "48px 40px 40px" }}>
            <SectionLabel>Legal</SectionLabel>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "28px", color: tokens.charcoal, margin: "0 0 32px" }}>
              {legalContent[key].title}
            </h2>
            {legalContent[key].content.split("\n\n").map((para, i) => (
              <p key={i} style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", lineHeight: 1.85, color: tokens.charcoal, opacity: 0.82, marginBottom: "20px" }}>
                {para}
              </p>
            ))}
          </div>
        </Modal>
      ))}

      {/* ─── Main Content ──────────────────────────────────────────────────── */}
      <main id="main-content">
        {/* ─── 2. Hero ──────────────────────────────────────────────────────── */}
        <section
          id="hero"
          aria-label="Hero — featured collections"
          style={{ position: "relative", height: "100vh", overflow: "hidden" }}
        >
          <div role="tablist" aria-label="Hero image slides" style={{ position: "absolute", inset: 0 }}>
            {heroSlides.map((slide, i) => (
              <div
                key={i}
                role="tabpanel"
                id={`slide-panel-${i}`}
                aria-label={slide.caption}
                aria-hidden={i !== activeSlide}
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: i === activeSlide ? 1 : 0,
                  transition: `opacity ${fadeDuration} ease-in-out`,
                  zIndex: i === activeSlide ? 1 : 0,
                }}
              >
                <ImageWithFallback
                  src={slide.src}
                  alt={slide.alt}
                  fetchpriority={i === 0 ? ("high" as any) : undefined}
                  loading={i === 0 ? "eager" : "lazy"}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
                />
              </div>
            ))}
          </div>

          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, rgba(20,18,15,0.92) 0%, rgba(20,18,15,0.28) 55%, transparent 100%)",
              zIndex: 2,
              pointerEvents: "none",
            }}
            aria-hidden="true"
          />

          <div
            className="hero-text"
            style={{ position: "absolute", bottom: "80px", left: "80px", right: "80px", zIndex: 3 }}
          >
            <BeadworkMotif count={8} />
            <h1
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 300,
                fontSize: "clamp(2.8rem, 6vw, 6rem)",
                color: tokens.ivory,
                margin: "0 0 16px",
                lineHeight: 1.1,
              }}
            >
              {heroSlides[activeSlide].caption}
            </h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "18px", color: "rgba(245,240,232,0.72)", margin: "0 0 40px" }}>
              {heroSlides[activeSlide].sub}
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              <BrassButton onClick={() => document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" })}>
                Explore the Collection
              </BrassButton>
              <GhostButton onClick={() => document.getElementById("bespoke")?.scrollIntoView({ behavior: "smooth" })}>
                Book a Fitting
              </GhostButton>
            </div>
            {/* Slide indicators */}
            <div style={{ display: "flex", gap: "8px", marginTop: "40px", alignItems: "center" }} role="tablist" aria-label="Hero slides">
              {heroSlides.map((slide, i) => (
                <button
                  key={i}
                  role="tab"
                  id={`slide-tab-${i}`}
                  aria-selected={i === activeSlide}
                  aria-controls={`slide-panel-${i}`}
                  aria-label={`Slide ${i + 1}: ${slide.caption}`}
                  onClick={() => setActiveSlide(i)}
                  style={{ background: "none", border: "none", padding: "8px 0", cursor: "pointer", minHeight: "44px", display: "flex", alignItems: "center" }}
                >
                  <span
                    style={{
                      display: "block",
                      height: "4px",
                      width: i === activeSlide ? "32px" : "8px",
                      background: i === activeSlide ? tokens.brass : "rgba(245,240,232,0.35)",
                      borderRadius: "2px",
                      transition: prefersReducedMotion ? "none" : "width 0.3s ease",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 3. Brand Story ──────────────────────────────────────────────── */}
        <section
          id="story"
          aria-labelledby="story-heading"
          className="section-pad"
          style={{
            background: tokens.ivory,
            padding: "120px 80px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "start",
          }}
        >
          <div>
            <SectionLabel>Our Story</SectionLabel>
            <BeadworkMotif count={10} animate />
            <h2 id="story-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.5rem, 4vw, 4rem)", color: tokens.charcoal, margin: "0 0 32px", lineHeight: 1.15 }}>
              365 Days of Craft
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: 1.85, color: tokens.charcoal, marginBottom: "24px", opacity: 0.82 }}>
              The name is a declaration. 365 Fashion Africa was founded on the belief that a Nigerian man should never be without a garment equal to the occasion before him -- whether that occasion is a boardroom in Victoria Island, a naming ceremony in Enugu, or a wedding in Abuja. We design, source, and tailor for every day of the year, and for every dimension of the life a man of substance leads.
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: 1.85, color: tokens.charcoal, opacity: 0.82 }}>
              Our founder spent years studying international tailoring standards in London before returning to Nigeria with a single conviction: that the heritage of aso oke weaving, of agbada embroidery, of the senator cut, deserved the same precision and care as any Savile Row commission. The result is a boutique housed in a warm-stone and dark-wood showroom in Lagos, where every garment begins with a conversation and ends with a piece that carries the full weight of the moment it was made for.
            </p>
          </div>
          <div className="grid-2col" style={{ paddingTop: "80px", borderLeft: `2px solid ${tokens.brass}`, paddingLeft: "48px" }}>
            <blockquote
              style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: 400, fontSize: "clamp(1.4rem, 2.5vw, 2rem)", lineHeight: 1.55, color: tokens.charcoal, margin: 0 }}
            >
              "We do not make clothes. We make the garment a man reaches for when the moment demands that he arrive as himself -- completely."
            </blockquote>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: tokens.brass, marginTop: "32px", marginBottom: 0 }}>
              The Founder, 365 Fashion Africa
            </p>
          </div>
        </section>

        {/* ─── 4. Collections Grid ──────────────────────────────────────────── */}
        <section
          id="collections"
          aria-labelledby="collections-heading"
          className="section-pad"
          style={{ background: tokens.charcoal, padding: "120px 80px" }}
        >
          <div style={{ marginBottom: "60px" }}>
            <SectionLabel>The Collection</SectionLabel>
            <h2 id="collections-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3.5rem)", color: tokens.ivory, margin: 0 }}>
              Dressed for Every Occasion
            </h2>
          </div>
          <div className="grid-6col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
            {collections.map((col, i) => (
              <article
                key={i}
                style={{ position: "relative", aspectRatio: "4/5", overflow: "hidden", cursor: "pointer" }}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <a href={col.anchor} aria-label={`Browse ${col.name} — ${col.price}`} style={{ position: "absolute", inset: 0, zIndex: 10 }} />
                <ImageWithFallback
                  src={col.img}
                  alt={`${col.name} collection displayed in the 365 Fashion Africa showroom`}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                    transition: prefersReducedMotion ? "none" : "transform 0.5s ease",
                    transform: hoveredCard === i ? "scale(1.04)" : "scale(1)",
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{ position: "absolute", inset: "12px", border: `1px solid ${tokens.brass}`, opacity: hoveredCard === i ? 1 : 0, transition: prefersReducedMotion ? "none" : "opacity 0.3s ease", pointerEvents: "none" }}
                />
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px 24px 24px", background: "linear-gradient(to top, rgba(20,18,15,0.88) 0%, transparent 100%)", pointerEvents: "none" }}>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 500, color: tokens.ivory, margin: "0 0 4px" }}>{col.name}</p>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", letterSpacing: "0.1em", color: tokens.brass, margin: 0 }}>{col.price}</p>
                  {hoveredCard === i && <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: tokens.stone, marginTop: "8px", marginBottom: 0 }}>Explore</p>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ─── 5. New Arrivals ─────────────────────────────────────────────── */}
        <section
          id="new-arrivals"
          aria-labelledby="arrivals-heading"
          className="section-pad"
          style={{ background: tokens.ivory, padding: "120px 80px" }}
        >
          <div style={{ marginBottom: "60px" }}>
            <SectionLabel>New Arrivals</SectionLabel>
            <BeadworkMotif count={10} animate />
            <h2 id="arrivals-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3.5rem)", color: tokens.charcoal, margin: 0 }}>
              This Season
            </h2>
          </div>
          <div className="grid-4col" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "32px" }}>
            {newArrivals.map((item, i) => (
              <article key={i}>
                <div style={{ aspectRatio: "3/4", overflow: "hidden", marginBottom: "20px", position: "relative" }}>
                  <ImageWithFallback
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }}
                  />
                  <button
                    onClick={() => { setQuickViewItem(item); trackEvent("quick_view", { item: item.name }); }}
                    style={{
                      position: "absolute",
                      bottom: "12px",
                      left: "12px",
                      right: "12px",
                      background: "rgba(20,18,15,0.85)",
                      border: "none",
                      color: tokens.ivory,
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      padding: "12px",
                      cursor: "pointer",
                      minHeight: "44px",
                      opacity: 0,
                      transition: prefersReducedMotion ? "none" : "opacity 0.25s ease",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0"; }}
                    onFocus={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
                    onBlur={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0"; }}
                  >
                    Quick View
                  </button>
                  <button
                    onClick={() => { toggleWishlist(item); trackEvent("add_to_wishlist", { item: item.name }); }}
                    aria-label={`Save ${item.name} to wishlist`}
                    style={{
                      position: "absolute",
                      top: "12px",
                      right: "12px",
                      background: "rgba(20,18,15,0.6)",
                      border: "none",
                      cursor: "pointer",
                      color: wishlistItems.find((w) => w.name === item.name) ? tokens.brass : tokens.ivory,
                      minWidth: "44px",
                      minHeight: "44px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Heart size={16} fill={wishlistItems.find((w) => w.name === item.name) ? tokens.brass : "none"} />
                  </button>
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "20px", color: tokens.charcoal, margin: "0 0 6px" }}>
                  {item.name}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: tokens.charcoal, opacity: 0.6, margin: "0 0 10px", lineHeight: 1.6 }}>
                  {item.craft}
                </p>
                <p style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: "14px", color: tokens.brass, letterSpacing: "0.05em", margin: 0 }}>
                  {formatPrice(item.priceNGN, currency)}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ─── 6. Lookbook ─────────────────────────────────────────────────── */}
        <section
          id="lookbook"
          aria-labelledby="lookbook-heading"
          className="section-pad"
          style={{ background: tokens.charcoal, padding: "120px 80px" }}
        >
          <SectionLabel>Lookbook</SectionLabel>
          <BeadworkMotif count={10} animate />
          <h2 id="lookbook-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3.5rem)", color: tokens.ivory, margin: "0 0 40px" }}>
            Season Editorial
          </h2>
          <div className="grid-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={{ gridRow: "span 2", overflow: "hidden" }}>
              <ImageWithFallback src={image2} alt="Model in black embroidered senator wear with beaded cap — 365 Fashion Africa lookbook" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block", minHeight: "600px" }} />
            </div>
            <div style={{ aspectRatio: "4/3", overflow: "hidden" }}>
              <ImageWithFallback src={image3} alt="Agbada in white aso oke displayed on mannequin in the Lagos showroom" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }} />
            </div>
            <div style={{ aspectRatio: "4/3", overflow: "hidden" }}>
              <ImageWithFallback src={image1} alt="Heritage stripe knitwear from the 365 Fashion Africa seasonal collection" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }} />
            </div>
          </div>
        </section>

        {/* ─── 7. Craftsmanship ────────────────────────────────────────────── */}
        <section
          id="craftsmanship"
          aria-labelledby="craft-heading"
          className="section-pad"
          style={{ background: tokens.stone, padding: "120px 80px" }}
        >
          <SectionLabel>Craftsmanship</SectionLabel>
          <BeadworkMotif count={12} animate />
          <h2 id="craft-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3.5rem)", color: tokens.charcoal, margin: "0 0 60px" }}>
            Made by Hand
          </h2>
          <div className="grid-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "48px" }}>
            {[
              { title: "Fabric Sourcing", body: "Every fabric begins at source. We work directly with aso oke weavers across Oyo and Ondo States, selecting each bolt for weight, weave density, and colour integrity. Only textiles that meet our standard for hand and finish are accepted into the atelier." },
              { title: "The Tailoring Process", body: "Our tailors are trained in both Nigerian traditional construction and international pattern-cutting. Each garment is cut by hand, sewn in stages, and hand-finished at every seam. Ready-to-wear pieces are completed within 2 to 3 days. Bespoke commissions require 3 to 4 weeks from first fitting to final delivery." },
              { title: "Made to Measure", body: "No two bodies carry a garment the same way. Every commission -- from a single kaftan to a full wedding trousseau -- begins with a detailed measurement session in our Lagos showroom. Adjustments are made across two fittings before final sign-off." },
            ].map((col, i) => (
              <div key={i}>
                <div aria-hidden="true" style={{ width: "24px", height: "24px", background: tokens.brass, transform: "rotate(45deg)", marginBottom: "28px" }} />
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "24px", color: tokens.charcoal, margin: "0 0 16px" }}>{col.title}</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", lineHeight: 1.8, color: tokens.charcoal, opacity: 0.8, margin: 0 }}>{col.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── 8. Bespoke + Consultation Form ──────────────────────────────── */}
        <section
          id="bespoke"
          aria-labelledby="bespoke-heading"
          className="section-pad grid-2col"
          style={{ background: tokens.charcoal, padding: "120px 80px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px" }}
        >
          <div>
            <SectionLabel>Bespoke Service</SectionLabel>
            <BeadworkMotif count={8} animate />
            <h2 id="bespoke-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3vw, 3rem)", color: tokens.ivory, margin: "0 0 32px" }}>
              A Fitting Made Around You
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: 1.85, color: tokens.stone, marginBottom: "24px" }}>
              Our bespoke service begins not with a tape measure but with a conversation. We want to know the occasion, the weight of it, what you want to feel when you walk into the room. From there, we guide you through fabric selection, silhouette decisions, and embroidery detail -- all at the showroom in Lekki.
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: 1.85, color: tokens.stone }}>
              A full bespoke commission involves two fittings over a period of 3 to 4 weeks. The first fitting establishes cut and proportion. The second is a final review before the garment is finished and pressed. Every detail is documented so that future orders build on what we already know about your body and preferences.
            </p>
            <div style={{ marginTop: "40px", paddingTop: "32px", borderTop: `1px solid rgba(184,147,90,0.2)` }}>
              {[
                { step: "1", text: "Book a consultation below" },
                { step: "2", text: "First fitting and fabric selection at the showroom" },
                { step: "3", text: "Second fitting and final adjustments" },
                { step: "4", text: "Collection or delivery of your completed garment" },
              ].map((s) => (
                <div key={s.step} style={{ display: "flex", gap: "16px", marginBottom: "16px", alignItems: "flex-start" }}>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 600, letterSpacing: "0.1em", color: tokens.brass, minWidth: "20px", paddingTop: "2px" }}>{s.step}</span>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: tokens.stone, opacity: 0.75, margin: 0, lineHeight: 1.6 }}>{s.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "28px", color: tokens.ivory, margin: "0 0 32px" }}>
              Request a Consultation
            </h3>

            {formStatus === "success" ? (
              <div style={{ padding: "40px", border: `1px solid rgba(184,147,90,0.3)`, textAlign: "center" }}>
                <div aria-hidden="true" style={{ width: "32px", height: "32px", background: tokens.brass, transform: "rotate(45deg)", margin: "0 auto 24px" }} />
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "22px", color: tokens.ivory, margin: "0 0 12px" }}>
                  Your request has been received.
                </p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: tokens.stone, opacity: 0.7, margin: 0, lineHeight: 1.7 }}>
                  We will contact you within one business day to confirm your consultation date.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }} noValidate>
                {([
                  { id: "form-name", label: "Full Name", type: "text", key: "name", required: true, autoComplete: "name" },
                  { id: "form-phone", label: "Phone Number", type: "tel", key: "phone", required: true, autoComplete: "tel" },
                  { id: "form-email", label: "Email", type: "email", key: "email", required: true, autoComplete: "email" },
                ] as { id: string; label: string; type: string; key: keyof typeof formData; required: boolean; autoComplete: string }[]).map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} style={{ display: "block", fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: tokens.stone, marginBottom: "8px" }}>
                      {field.label}{field.required && <span aria-hidden="true" style={{ color: tokens.brass, marginLeft: "4px" }}>*</span>}
                    </label>
                    <input
                      id={field.id}
                      type={field.type}
                      required={field.required}
                      autoComplete={field.autoComplete}
                      value={formData[field.key]}
                      onChange={(e) => setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))}
                      style={{ width: "100%", background: "rgba(245,240,232,0.05)", border: "1px solid rgba(184,147,90,0.3)", color: tokens.ivory, padding: "12px 16px", fontFamily: "'Inter', sans-serif", fontSize: "15px", outline: "none", boxSizing: "border-box", minHeight: "44px" }}
                      onFocus={(e) => { (e.currentTarget as HTMLInputElement).style.borderColor = tokens.brass; }}
                      onBlur={(e) => { (e.currentTarget as HTMLInputElement).style.borderColor = "rgba(184,147,90,0.3)"; }}
                    />
                  </div>
                ))}
                <div>
                  <label htmlFor="form-garment" style={{ display: "block", fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: tokens.stone, marginBottom: "8px" }}>
                    Garment Type <span aria-hidden="true" style={{ color: tokens.brass, marginLeft: "4px" }}>*</span>
                  </label>
                  <select
                    id="form-garment"
                    required
                    value={formData.garmentType}
                    onChange={(e) => setFormData((prev) => ({ ...prev, garmentType: e.target.value }))}
                    style={{ width: "100%", background: tokens.charcoal, border: "1px solid rgba(184,147,90,0.3)", color: formData.garmentType ? tokens.ivory : "rgba(245,240,232,0.4)", padding: "12px 16px", fontFamily: "'Inter', sans-serif", fontSize: "15px", outline: "none", minHeight: "44px", cursor: "pointer" }}
                    onFocus={(e) => { (e.currentTarget as HTMLSelectElement).style.borderColor = tokens.brass; }}
                    onBlur={(e) => { (e.currentTarget as HTMLSelectElement).style.borderColor = "rgba(184,147,90,0.3)"; }}
                  >
                    <option value="" disabled>Select garment type</option>
                    {["Senator Wear", "Agbada", "Kaftan", "Suit", "Other"].map((opt) => (
                      <option key={opt} value={opt} style={{ background: tokens.charcoal, color: tokens.ivory }}>{opt}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="form-date" style={{ display: "block", fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: tokens.stone, marginBottom: "8px" }}>
                    Preferred Date
                  </label>
                  <input
                    id="form-date"
                    type="date"
                    value={formData.date}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                    style={{ width: "100%", background: "rgba(245,240,232,0.05)", border: "1px solid rgba(184,147,90,0.3)", color: tokens.ivory, padding: "12px 16px", fontFamily: "'Inter', sans-serif", fontSize: "15px", outline: "none", boxSizing: "border-box", minHeight: "44px", colorScheme: "dark" }}
                    onFocus={(e) => { (e.currentTarget as HTMLInputElement).style.borderColor = tokens.brass; }}
                    onBlur={(e) => { (e.currentTarget as HTMLInputElement).style.borderColor = "rgba(184,147,90,0.3)"; }}
                  />
                </div>
                <div>
                  <label htmlFor="form-message" style={{ display: "block", fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: tokens.stone, marginBottom: "8px" }}>
                    Message
                  </label>
                  <textarea
                    id="form-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    style={{ width: "100%", background: "rgba(245,240,232,0.05)", border: "1px solid rgba(184,147,90,0.3)", color: tokens.ivory, padding: "12px 16px", fontFamily: "'Inter', sans-serif", fontSize: "15px", outline: "none", resize: "vertical", boxSizing: "border-box" }}
                    onFocus={(e) => { (e.currentTarget as HTMLTextAreaElement).style.borderColor = tokens.brass; }}
                    onBlur={(e) => { (e.currentTarget as HTMLTextAreaElement).style.borderColor = "rgba(184,147,90,0.3)"; }}
                  />
                </div>
                {formStatus === "error" && (
                  <p role="alert" style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#e05252", margin: 0 }}>
                    Something went wrong. Please try again or contact us directly at hello@365fashionafrica.com.
                  </p>
                )}
                <BrassButton type="submit" loading={formStatus === "submitting"} style={{ alignSelf: "flex-start" }}>
                  Request Consultation
                </BrassButton>
              </form>
            )}
          </div>
        </section>

        {/* ─── 9. Size Guide ────────────────────────────────────────────────── */}
        <section
          id="size-guide"
          aria-labelledby="size-heading"
          className="section-pad"
          style={{ background: tokens.ivory, padding: "120px 80px" }}
        >
          <SectionLabel>Size Guide</SectionLabel>
          <BeadworkMotif count={10} animate />
          <h2 id="size-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3.5rem)", color: tokens.charcoal, margin: "0 0 48px" }}>
            Nigerian Menswear Sizing
          </h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Inter', sans-serif", fontSize: "14px" }}>
              <thead>
                <tr>
                  {["Measurement", "S", "M", "L", "XL", "XXL"].map((h) => (
                    <th key={h} scope="col" style={{ padding: "16px 24px", textAlign: h === "Measurement" ? "left" : "center", fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: tokens.brass, borderBottom: `2px solid ${tokens.brass}`, fontWeight: 600 }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { label: "Chest (cm)", values: [88, 96, 104, 112, 120] },
                  { label: "Waist (cm)", values: [76, 84, 92, 100, 108] },
                  { label: "Hip (cm)", values: [90, 98, 106, 114, 122] },
                  { label: "Sleeve (cm)", values: [62, 63, 64, 65, 66] },
                  { label: "Length (cm)", values: [68, 70, 72, 74, 76] },
                  { label: "Agbada Length (cm)", values: [130, 133, 136, 139, 142] },
                  { label: "Senator Length (cm)", values: [74, 76, 78, 80, 82] },
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? "transparent" : "rgba(217,207,193,0.3)" }}>
                    <td style={{ padding: "16px 24px", fontFamily: "'Montserrat', sans-serif", fontSize: "12px", letterSpacing: "0.08em", color: tokens.charcoal, borderBottom: "1px solid rgba(20,18,15,0.1)" }}>{row.label}</td>
                    {row.values.map((v, j) => (
                      <td key={j} style={{ padding: "16px 24px", textAlign: "center", color: tokens.charcoal, borderBottom: "1px solid rgba(20,18,15,0.1)" }}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: tokens.charcoal, opacity: 0.6, marginTop: "24px", fontStyle: "italic" }}>
            All measurements are in centimetres. Garments are made to your exact measurements by default. These sizes serve as a reference point for consultation only.
          </p>
        </section>

        {/* ─── 10. Testimonials & Press ────────────────────────────────────── */}
        <section
          id="testimonials"
          aria-labelledby="testimonials-heading"
          className="section-pad"
          style={{ background: tokens.charcoal, padding: "120px 80px" }}
        >
          <SectionLabel>Testimonials & Press</SectionLabel>
          <BeadworkMotif count={10} animate />
          <h2 id="testimonials-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3.5rem)", color: tokens.ivory, margin: "0 0 60px" }}>
            What Our Clients Say
          </h2>
          <div className="grid-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "48px", marginBottom: "80px" }}>
            {testimonials.map((t, i) => (
              <blockquote key={i} style={{ margin: 0, borderTop: "1px solid rgba(184,147,90,0.3)", paddingTop: "32px" }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: 400, fontSize: "20px", lineHeight: 1.65, color: tokens.ivory, margin: "0 0 24px" }}>
                  "{t.quote}"
                </p>
                <cite style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: tokens.brass, fontStyle: "normal" }}>
                  {t.author}
                </cite>
              </blockquote>
            ))}
          </div>

          {/* Press mentions */}
          <div style={{ borderTop: `1px solid rgba(184,147,90,0.15)`, paddingTop: "48px" }}>
            <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: tokens.brass, marginBottom: "32px", opacity: 0.7 }}>
              As Seen In
            </p>
            <div style={{ display: "flex", gap: "48px", flexWrap: "wrap", alignItems: "flex-start" }}>
              {pressItems.map((p, i) => (
                <div key={i} style={{ maxWidth: "280px" }}>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: tokens.brass, marginBottom: "8px", marginTop: 0 }}>
                    {p.outlet} <span style={{ opacity: 0.5, marginLeft: "8px" }}>{p.year}</span>
                  </p>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "18px", color: tokens.stone, margin: 0, lineHeight: 1.5 }}>
                    "{p.quote}"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 11. Social Proof Strip ───────────────────────────────────────── */}
        <section
          aria-label="Brand imagery"
          style={{ background: tokens.espresso, padding: "0" }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
            {[image1, image2, image3, image1].map((img, i) => (
              <div key={i} style={{ aspectRatio: "1/1", overflow: "hidden" }}>
                <ImageWithFallback
                  src={img}
                  alt={`365 Fashion Africa showroom — interior photography ${i + 1}`}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                    display: "block",
                    transition: prefersReducedMotion ? "none" : "transform 0.5s ease",
                    filter: "brightness(0.85)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)";
                    (e.currentTarget as HTMLImageElement).style.filter = "brightness(1)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
                    (e.currentTarget as HTMLImageElement).style.filter = "brightness(0.85)";
                  }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* ─── 12. Showroom ────────────────────────────────────────────────── */}
        <section
          id="showroom"
          aria-labelledby="showroom-heading"
          className="section-pad grid-2col"
          style={{ background: tokens.stone, padding: "120px 80px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}
        >
          <div>
            <SectionLabel>Visit Us</SectionLabel>
            <BeadworkMotif count={8} animate />
            <h2 id="showroom-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3vw, 3rem)", color: tokens.charcoal, margin: "0 0 32px" }}>
              The 365 Showroom
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", lineHeight: 1.85, color: tokens.charcoal, opacity: 0.82, marginBottom: "40px" }}>
              The showroom is a considered space -- warm stone walls, dark-stained hardwood, and natural light that falls across the fabric swatches and finished garments in a way that lets you see what you are actually buying. We invite you to come in, sit down, and take your time. Appointments are available six days a week.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "40px" }}>
              {[
                { label: "Address", value: "12 Admiralty Way, Lekki Phase 1, Lagos, Nigeria" },
                { label: "Hours", value: "Monday to Saturday: 10:00 to 19:00\nSunday: 12:00 to 17:00" },
                { label: "Phone", value: "+234 803 000 0365" },
                { label: "Email", value: "hello@365fashionafrica.com" },
              ].map((item) => (
                <div key={item.label}>
                  <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: tokens.brass, marginBottom: "4px", marginTop: 0 }}>
                    {item.label}
                  </p>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: tokens.charcoal, margin: 0, whiteSpace: "pre-line" }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
            <BrassButton
              onClick={() => { document.getElementById("bespoke")?.scrollIntoView({ behavior: "smooth" }); trackEvent("showroom_booking_cta"); }}
              style={{ background: tokens.espresso, color: tokens.ivory }}
            >
              Book an In-Person Consultation
            </BrassButton>
          </div>

          <div>
            {/* Google Maps embed */}
            <div style={{ border: `2px solid ${tokens.brass}`, overflow: "hidden", height: "420px", position: "relative" }}>
              <iframe
                title="365 Fashion Africa showroom location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7291!2d3.4219!3d6.4281!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjUnNDEuMiJOIDPCsDI1JzE4LjgiRQ!5e0!3m2!1sen!2sng!4v1720047600000!5m2!1sen!2sng"
                width="100%"
                height="100%"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Google Maps showing 365 Fashion Africa showroom location in Lekki Phase 1, Lagos"
              />
            </div>
            <a
              href="https://maps.google.com/?q=Lekki+Phase+1+Lagos+Nigeria"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginTop: "16px", fontFamily: "'Montserrat', sans-serif", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: tokens.brass, textDecoration: "none", opacity: 0.85 }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.85"; }}
            >
              Open in Google Maps <ArrowRight size={12} />
            </a>
          </div>
        </section>

        {/* ─── 13. FAQ ─────────────────────────────────────────────────────── */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="section-pad"
          style={{ background: tokens.ivory, padding: "120px 80px" }}
        >
          <SectionLabel>FAQ</SectionLabel>
          <BeadworkMotif count={10} animate />
          <h2 id="faq-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3.5rem)", color: tokens.charcoal, margin: "0 0 60px" }}>
            Common Questions
          </h2>
          <div style={{ maxWidth: "800px", display: "flex", flexDirection: "column" }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ borderBottom: "1px solid rgba(20,18,15,0.12)" }}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-btn-${i}`}
                  style={{ width: "100%", background: "none", border: "none", padding: "24px 0", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", minHeight: "44px", textAlign: "left" }}
                >
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500, fontSize: "20px", color: tokens.charcoal }}>
                    {faq.q}
                  </span>
                  <span style={{ color: tokens.brass, flexShrink: 0 }} aria-hidden="true">
                    {openFaq === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </span>
                </button>
                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  hidden={openFaq !== i}
                  style={{ paddingBottom: "24px" }}
                >
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", lineHeight: 1.8, color: tokens.charcoal, opacity: 0.72, margin: 0 }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── 14. Newsletter ──────────────────────────────────────────────── */}
        <section
          id="newsletter"
          aria-labelledby="newsletter-heading"
          className="section-pad"
          style={{ background: tokens.charcoal, padding: "120px 80px", textAlign: "center" }}
        >
          <SectionLabel>Newsletter</SectionLabel>
          <h2 id="newsletter-heading" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 3.5vw, 3.5rem)", color: tokens.ivory, margin: "0 0 16px" }}>
            Early Access to New Collections
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "16px", color: tokens.stone, marginBottom: "48px", opacity: 0.82 }}>
            Be the first to see new arrivals, lookbook drops, and limited bespoke slots.
          </p>

          {newsletterStatus === "success" ? (
            <div style={{ maxWidth: "480px", margin: "0 auto", padding: "32px", border: `1px solid rgba(184,147,90,0.3)` }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "22px", color: tokens.ivory, margin: "0 0 8px" }}>
                You are on the list.
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: tokens.stone, opacity: 0.6, margin: 0 }}>
                Expect editorial dispatches, not inbox noise.
              </p>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} style={{ display: "flex", maxWidth: "480px", margin: "0 auto 16px" }} noValidate>
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Your email address"
                value={newsletterEmail}
                required
                onChange={(e) => setNewsletterEmail(e.target.value)}
                autoComplete="email"
                style={{ flex: 1, background: "rgba(245,240,232,0.07)", border: "1px solid rgba(184,147,90,0.3)", borderRight: "none", color: tokens.ivory, padding: "14px 20px", fontFamily: "'Inter', sans-serif", fontSize: "15px", outline: "none", minHeight: "44px" }}
                onFocus={(e) => { (e.currentTarget as HTMLInputElement).style.borderColor = tokens.brass; }}
                onBlur={(e) => { (e.currentTarget as HTMLInputElement).style.borderColor = "rgba(184,147,90,0.3)"; }}
              />
              <BrassButton type="submit" loading={newsletterStatus === "submitting"}>Subscribe</BrassButton>
            </form>
          )}
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: tokens.stone, opacity: 0.5, margin: 0 }}>
            No spam. Unsubscribe at any time.
          </p>
        </section>
      </main>

      {/* ─── 15. Footer ──────────────────────────────────────────────────────── */}
      <footer role="contentinfo" style={{ background: tokens.espresso }}>
        {/* Beadwork border */}
        <div aria-hidden="true" style={{ display: "flex", overflow: "hidden", height: "20px", alignItems: "center" }}>
          {Array.from({ length: 100 }).map((_, i) => (
            <div key={i} style={{ width: "20px", height: "20px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: "8px", height: "8px", background: i % 2 === 0 ? tokens.brass : "rgba(184,147,90,0.25)", transform: "rotate(45deg)" }} />
            </div>
          ))}
        </div>

        <div
          className="footer-grid"
          style={{ padding: "80px 80px 40px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "48px" }}
        >
          {/* Brand column */}
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "6px", marginBottom: "20px" }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 600, color: tokens.brass }}>365</span>
              <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", fontWeight: 500, letterSpacing: "0.18em", color: tokens.stone, textTransform: "uppercase", opacity: 0.7 }}>Fashion Africa</span>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: tokens.stone, opacity: 0.6, lineHeight: 1.75, marginBottom: "24px", marginTop: 0 }}>
              Luxury African menswear. Handcrafted in Lagos for men who know what a garment should cost and what it should give back.
            </p>
            {/* Social links */}
            <div style={{ display: "flex", gap: "16px" }}>
              {[
                { label: "Instagram", href: "https://www.instagram.com/365fashionafrica" },
                { label: "Facebook", href: "https://www.facebook.com/365fashionafrica" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} — 365 Fashion Africa`}
                  style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: tokens.brass, textDecoration: "none", opacity: 0.72, minHeight: "28px", display: "inline-flex", alignItems: "center" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.72"; }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {[
            { heading: "Shop", links: [{ label: "Senator Wear", href: "#collections" }, { label: "Agbada", href: "#collections" }, { label: "Kaftans", href: "#collections" }, { label: "Suits", href: "#collections" }, { label: "Footwear", href: "#collections" }, { label: "Accessories", href: "#collections" }] },
            { heading: "Services", links: [{ label: "Bespoke Tailoring", href: "#bespoke" }, { label: "Made to Measure", href: "#bespoke" }, { label: "Styling Consultation", href: "#showroom" }, { label: "Size Guide", href: "#size-guide" }, { label: "FAQ", href: "#faq" }] },
            {
              heading: "Contact",
              links: [
                { label: "12 Admiralty Way, Lekki Phase 1", href: "#showroom" },
                { label: "Lagos, Nigeria", href: "#showroom" },
                { label: "+234 803 000 0365", href: "tel:+2348030000365" },
                { label: "hello@365fashionafrica.com", href: "mailto:hello@365fashionafrica.com" },
              ],
            },
          ].map((col) => (
            <div key={col.heading}>
              <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: tokens.brass, marginBottom: "20px", marginTop: 0, fontWeight: 600 }}>
                {col.heading}
              </p>
              <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {col.links.map((link) => (
                  <li key={link.label} style={{ marginBottom: "10px" }}>
                    <a
                      href={link.href}
                      style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", color: tokens.stone, textDecoration: "none", opacity: 0.65, display: "inline-block", minHeight: "28px", lineHeight: "28px" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.65"; }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer bottom bar */}
        <div style={{ borderTop: "1px solid rgba(184,147,90,0.2)", margin: "0 80px", padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: tokens.stone, opacity: 0.4, margin: 0 }}>
            {new Date().getFullYear()} 365 Fashion Africa. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            {[
              { label: "Returns Policy", key: "returns" },
              { label: "Privacy Policy", key: "privacy" },
              { label: "Terms of Service", key: "terms" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setLegalModal(item.key as any)}
                style={{ background: "none", border: "none", fontFamily: "'Inter', sans-serif", fontSize: "12px", color: tokens.stone, cursor: "pointer", opacity: 0.4, minHeight: "44px", display: "inline-flex", alignItems: "center", padding: 0 }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "1"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.opacity = "0.4"; }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Payment / security note */}
        <div style={{ padding: "16px 80px 32px", textAlign: "center" }}>
          <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: tokens.stone, opacity: 0.3, margin: 0 }}>
            Secure payments via Paystack & Flutterwave. Bank transfer available on request.
          </p>
        </div>
      </footer>
    </div>
  );
}
