import type { Metadata } from "next";
import { Check, Zap, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pricing — T.O.S.E",
  description: "Simple, transparent pricing for entertainment professionals.",
};

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    description: "For individuals just getting started on T.O.S.E.",
    features: [
      "Basic marketplace access",
      "Up to 2 active bookings",
      "Standard escrow payments",
      "Digital contracts",
      "Basic messaging",
      "Community support",
    ],
    cta: "Get Started Free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "₦9,900",
    period: "/month",
    description: "For serious professionals running their entertainment business.",
    features: [
      "Full marketplace access",
      "Unlimited bookings",
      "Priority escrow processing",
      "AI Chief of Staff",
      "Advanced project management",
      "Invoicing & payroll tools",
      "Analytics dashboard",
      "Priority support",
    ],
    cta: "Start 14-Day Free Trial",
    href: "/signup?plan=pro",
    highlighted: true,
    badge: "Most Popular",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For agencies, promoters and large entertainment operations.",
    features: [
      "Everything in Professional",
      "Multi-user workspace",
      "Advanced AI capabilities",
      "Custom contract templates",
      "Dedicated account manager",
      "API access & integrations",
      "White-label options",
      "SLA & enterprise support",
    ],
    cta: "Contact Sales",
    href: "/contact",
    highlighted: false,
  },
];

const faqs = [
  { q: "Is there a free plan?", a: "Yes! The Starter plan is completely free with no credit card required. You get access to core features to get started." },
  { q: "How does escrow work?", a: "When a booking is made, payment is held in our secure escrow. Funds are released only when agreed milestones are completed." },
  { q: "Can I cancel anytime?", a: "Absolutely. Cancel your subscription anytime from your dashboard. No lock-in periods, no cancellation fees." },
  { q: "What transaction fees apply?", a: "A small percentage fee applies to each escrow transaction. This varies by plan — lower fees on Professional and Enterprise." },
  { q: "Is T.O.S.E available outside Nigeria?", a: "We're launching in Nigeria first, with expansion across Africa and globally planned. Join the waitlist for your region." },
  { q: "Do vendors and artists pay too?", a: "Yes — all user types have access to the same plan tiers based on the features they need for their side of the platform." },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">

      {/* Hero */}
      <div className="relative pt-32 pb-20 text-center overflow-hidden border-b border-[#2A2A2A]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[180px] opacity-[0.07] pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #D4A843, transparent)" }} />
        <div className="relative container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-[#C9973A] mb-4">Pricing</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
            Simple,{" "}
            <span style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              transparent pricing
            </span>
          </h1>
          <p className="text-[#9A9A9A] text-lg max-w-xl mx-auto">Start free, scale as you grow. No hidden fees, no surprises.</p>
        </div>
      </div>

      {/* Plans */}
      <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start mb-20">
          {plans.map(({ name, price, period, description, features, cta, href, highlighted, badge }) => (
            <div key={name}
              className={`relative flex flex-col rounded-2xl p-6 border transition-all duration-300 ${highlighted ? "border-[#C9973A]/60 bg-[#141414]" : "border-[#2A2A2A] bg-[#141414] hover:border-[#C9973A]/30"}`}
              style={highlighted ? { boxShadow: "0 0 40px rgba(201,151,58,0.08)" } : {}}>
              {badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 text-xs font-semibold text-[#0A0A0A] rounded-full"
                    style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 100%)" }}>{badge}</span>
                </div>
              )}
              <div className="mb-6">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9973A] mb-3">{name}</p>
                <div className="flex items-end gap-1 mb-3">
                  <span className="text-4xl font-bold text-white" style={{ fontFamily: "var(--font-heading)" }}>{price}</span>
                  {period && <span className="text-sm text-[#9A9A9A] mb-1.5">{period}</span>}
                </div>
                <p className="text-sm text-[#9A9A9A] leading-relaxed">{description}</p>
              </div>
              <div className="h-px bg-[#2A2A2A] mb-6" />
              <div className="flex flex-col gap-3 flex-1 mb-8">
                {features.map((f) => (
                  <div key={f} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: highlighted ? "linear-gradient(135deg, #E8C56A, #C9973A)" : "#1A1A1A", border: highlighted ? "none" : "1px solid #2A2A2A" }}>
                      <Check size={11} className={highlighted ? "text-[#0A0A0A]" : "text-[#C9973A]"} strokeWidth={3} />
                    </div>
                    <span className="text-sm text-[#9A9A9A]">{f}</span>
                  </div>
                ))}
              </div>
              <Link href={href}
                className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${highlighted ? "text-[#0A0A0A]" : "text-white border border-[#2A2A2A] hover:border-[#C9973A] hover:text-[#C9973A]"}`}
                style={highlighted ? { background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)" } : {}}>
                {highlighted && <Zap size={14} />}
                {cta}
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="border-t border-[#2A2A2A] pt-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12" style={{ fontFamily: "var(--font-heading)" }}>
            Frequently asked questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map(({ q, a }) => (
              <div key={q} className="p-6 rounded-2xl bg-[#141414] border border-[#2A2A2A]">
                <h3 className="text-sm font-semibold text-white mb-2">{q}</h3>
                <p className="text-sm text-[#9A9A9A] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="text-[#9A9A9A] mb-6">Still have questions? We're happy to help.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup" className="flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-[#0A0A0A] rounded-xl"
              style={{ background: "linear-gradient(135deg, #E8C56A 0%, #C9973A 50%, #8B6520 100%)" }}>
              Start Free <ArrowRight size={15} />
            </Link>
            <Link href="/contact" className="flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white border border-[#2A2A2A] rounded-xl hover:border-[#C9973A] transition-colors duration-200">
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}