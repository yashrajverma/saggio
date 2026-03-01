import React, { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { ArrowRight, ChevronRight, Check } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { LottiePlayer } from "../components/LottiePlayer";
import { LOTTIE } from "../constants/lottie";
import {
  Heart,
  Stethoscope,
  Car,
  Plane,
  TrendingUp,
  Building,
  type LucideIcon,
} from "lucide-react";

interface InsuranceType {
  icon: LucideIcon;
  name: string;
  description: string;
}

interface Faq {
  q: string;
  a: string;
}

interface InsurancePageData {
  slug: string;
  title: string;
  subtitle: string;
  heroImage: string;
  startingAt: string;
  whatTitle: string;
  whatDescription: string;
  types: InsuranceType[];
  costTitle: string;
  costDescription: string;
  costFactors: string[];
  steps: { title: string; description: string }[];
  faqs: Faq[];
}

const insuranceData: Record<string, InsurancePageData> = {
  life: {
    slug: "life",
    title: "Life Insurance",
    subtitle: "Secure your family's future with comprehensive life coverage starting at affordable premiums.",
    heroImage:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
    startingAt: "₹500/mo",
    whatTitle: "What life insurance do you need?",
    whatDescription:
      "Life insurance provides financial protection for your loved ones. Choose from multiple plan types to suit your needs.",
    types: [
      { icon: Heart, name: "Term Insurance", description: "Pure protection at lowest premiums" },
      { icon: Heart, name: "Endowment Plans", description: "Insurance + savings combined" },
      { icon: Heart, name: "Child Plans", description: "Secure your child's future" },
      { icon: Heart, name: "Money Back Plans", description: "Periodic returns on your investment" },
      { icon: Heart, name: "Pension Plans", description: "Retirement income planning" },
      { icon: Heart, name: "ULIP", description: "Market-linked insurance plans" },
    ],
    costTitle: "How much does life insurance cost?",
    costDescription:
      "Life insurance premiums depend on several factors. Most plans start from as low as ₹500/month.",
    costFactors: ["Age and health condition", "Coverage amount", "Policy term", "Lifestyle factors", "Add-on riders"],
    steps: [
      { title: "Tell us about yourself", description: "Share basic details about your age, health, and coverage needs." },
      { title: "Compare plans", description: "Review and compare quotes from top insurers side by side." },
      { title: "Choose your coverage", description: "Select the plan that best fits your needs and budget." },
      { title: "Get insured", description: "Complete your application online and get covered instantly." },
    ],
    faqs: [
      { q: "What is the minimum age for life insurance?", a: "Most insurers offer coverage from age 18. Some child plans start from birth." },
      { q: "How much coverage do I need?", a: "A common rule is 10-15x your annual income. Our advisors can help determine the right amount." },
      { q: "Can I have multiple life insurance policies?", a: "Yes, you can hold multiple policies from different insurers." },
      { q: "What happens if I miss a premium payment?", a: "Most policies have a grace period of 30 days. After that, lapse provisions apply." },
    ],
  },
  health: {
    slug: "health",
    title: "Health Insurance",
    subtitle: "Complete healthcare protection for you and your family with cashless hospitalization.",
    heroImage:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
    startingAt: "₹300/mo",
    whatTitle: "What health insurance do you need?",
    whatDescription:
      "Health insurance covers medical expenses and provides financial security during health emergencies.",
    types: [
      { icon: Stethoscope, name: "Individual Health", description: "Coverage for single individuals" },
      { icon: Stethoscope, name: "Family Floater", description: "One plan for the whole family" },
      { icon: Stethoscope, name: "Critical Illness", description: "Lump-sum payout for serious illnesses" },
      { icon: Stethoscope, name: "Senior Citizens", description: "Designed for ages 60+" },
      { icon: Stethoscope, name: "Top-up Plans", description: "Extra coverage at low cost" },
      { icon: Stethoscope, name: "Group Health", description: "Coverage for employees and teams" },
    ],
    costTitle: "How much does health insurance cost?",
    costDescription:
      "Health insurance premiums vary based on your needs. Plans start from as low as ₹300/month.",
    costFactors: ["Age of insured members", "Sum insured amount", "Pre-existing conditions", "City of residence", "Add-on covers"],
    steps: [
      { title: "Share your details", description: "Tell us about your family members and health needs." },
      { title: "Compare plans", description: "Review quotes from leading health insurers." },
      { title: "Pick your plan", description: "Choose coverage, sum insured, and add-ons." },
      { title: "Get covered", description: "Complete KYC online and start your coverage." },
    ],
    faqs: [
      { q: "Is there a waiting period?", a: "Most policies have a 30-day initial waiting period and 2-4 years for pre-existing conditions." },
      { q: "What is cashless hospitalization?", a: "You can get treated at network hospitals without paying upfront. The insurer settles directly." },
      { q: "Can I port my existing policy?", a: "Yes, IRDAI allows porting between insurers while retaining benefits like waiting period credits." },
      { q: "Are pre-existing conditions covered?", a: "Yes, after the specified waiting period (usually 2-4 years depending on the policy)." },
    ],
  },
  motor: {
    slug: "motor",
    title: "Motor Insurance",
    subtitle: "Comprehensive coverage for your vehicles with instant policy issuance and hassle-free claims.",
    heroImage:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&q=80",
    startingAt: "₹200/mo",
    whatTitle: "What motor insurance do you need?",
    whatDescription:
      "Motor insurance is mandatory in India. Choose from comprehensive or third-party plans.",
    types: [
      { icon: Car, name: "Car Insurance", description: "Comprehensive four-wheeler coverage" },
      { icon: Car, name: "Two Wheeler", description: "Bike and scooter insurance" },
      { icon: Car, name: "Commercial Vehicle", description: "Trucks, vans, and fleet coverage" },
      { icon: Car, name: "Third Party", description: "Mandatory legal requirement" },
      { icon: Car, name: "Own Damage", description: "Cover for your vehicle's damages" },
      { icon: Car, name: "Add-on Covers", description: "Zero depreciation, roadside assist" },
    ],
    costTitle: "How much does motor insurance cost?",
    costDescription:
      "Motor insurance premiums depend on your vehicle type and coverage. Plans start from ₹200/month.",
    costFactors: ["Vehicle type and model", "IDV (Insured Declared Value)", "No-claim bonus", "Add-on covers selected", "City of registration"],
    steps: [
      { title: "Enter vehicle details", description: "Share your vehicle registration and model information." },
      { title: "Compare quotes", description: "Get instant quotes from top motor insurers." },
      { title: "Select your plan", description: "Choose between comprehensive and third-party options." },
      { title: "Instant policy", description: "Pay online and receive your policy instantly." },
    ],
    faqs: [
      { q: "Is motor insurance mandatory?", a: "Yes, at minimum third-party liability insurance is legally required in India." },
      { q: "What is NCB?", a: "No Claim Bonus is a discount on renewal premium for every claim-free year, up to 50%." },
      { q: "Can I transfer my policy?", a: "Yes, motor insurance can be transferred when you sell your vehicle to the new owner." },
      { q: "What does comprehensive cover include?", a: "It covers both third-party liability and own-damage to your vehicle." },
    ],
  },
  travel: {
    slug: "travel",
    title: "Travel Insurance",
    subtitle: "Travel with confidence—protection for trip cancellations, medical emergencies, and lost baggage.",
    heroImage:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80",
    startingAt: "₹150/trip",
    whatTitle: "What travel insurance do you need?",
    whatDescription:
      "Travel insurance protects you against unforeseen events during your trips.",
    types: [
      { icon: Plane, name: "Domestic Travel", description: "Coverage within India" },
      { icon: Plane, name: "International Travel", description: "Worldwide coverage" },
      { icon: Plane, name: "Student Travel", description: "For students studying abroad" },
      { icon: Plane, name: "Family Travel", description: "Cover the whole family" },
      { icon: Plane, name: "Business Travel", description: "For corporate trips" },
      { icon: Plane, name: "Adventure Sports", description: "Extreme activities coverage" },
    ],
    costTitle: "How much does travel insurance cost?",
    costDescription:
      "Travel insurance is affordable and can start from as low as ₹150 per trip.",
    costFactors: ["Destination country", "Trip duration", "Age of travelers", "Coverage amount", "Adventure activities"],
    steps: [
      { title: "Enter trip details", description: "Share your destination, dates, and number of travelers." },
      { title: "Compare options", description: "Review plans from leading travel insurers." },
      { title: "Choose coverage", description: "Select medical, baggage, and cancellation limits." },
      { title: "Travel safe", description: "Get your policy emailed instantly before departure." },
    ],
    faqs: [
      { q: "When should I buy travel insurance?", a: "Ideally right after booking your trip to get maximum coverage including cancellation benefits." },
      { q: "Does it cover COVID-19?", a: "Most modern travel policies include COVID-19 medical coverage. Check specific policy terms." },
      { q: "What is the claim process?", a: "Contact the insurer's 24/7 helpline. Cashless treatment at network hospitals or reimbursement." },
      { q: "Are adventure sports covered?", a: "Standard policies may exclude them. Opt for adventure sports add-on for full coverage." },
    ],
  },
  investment: {
    slug: "investment",
    title: "Investment Plans",
    subtitle: "Grow your wealth with smart investment solutions that offer insurance protection and returns.",
    heroImage:
      "https://images.unsplash.com/photo-1553729459-uj647a38068?w=600&q=80",
    startingAt: "₹1,000/mo",
    whatTitle: "What investment plan suits you?",
    whatDescription:
      "Investment plans combine insurance with wealth creation, giving you the best of both worlds.",
    types: [
      { icon: TrendingUp, name: "ULIP", description: "Market-linked insurance plans" },
      { icon: TrendingUp, name: "Retirement Plans", description: "Build your retirement corpus" },
      { icon: TrendingUp, name: "Savings Plans", description: "Guaranteed returns with insurance" },
      { icon: TrendingUp, name: "Child Plans", description: "Secure your child's education" },
      { icon: TrendingUp, name: "Money Back", description: "Periodic payouts during policy term" },
      { icon: TrendingUp, name: "Endowment", description: "Lump-sum maturity benefit" },
    ],
    costTitle: "How much should you invest?",
    costDescription:
      "Investment plans start from ₹1,000/month. The right amount depends on your goals.",
    costFactors: ["Investment goal", "Time horizon", "Risk appetite", "Tax benefits needed", "Desired maturity amount"],
    steps: [
      { title: "Define your goals", description: "Tell us about your financial objectives and timeline." },
      { title: "Get recommendations", description: "Our experts suggest the best plans for you." },
      { title: "Compare returns", description: "Review projected returns and benefits side by side." },
      { title: "Start investing", description: "Complete your application and start building wealth." },
    ],
    faqs: [
      { q: "Are investment plans safe?", a: "Plans like endowments offer guaranteed returns. ULIPs carry market risk but have higher potential." },
      { q: "What tax benefits are available?", a: "Premiums qualify for 80C deduction. Maturity proceeds may be tax-free under 10(10D)." },
      { q: "Can I withdraw early?", a: "ULIPs have a 5-year lock-in. Other plans may have surrender charges for early withdrawal." },
      { q: "What is the minimum tenure?", a: "Varies by plan—typically 5 to 20 years depending on the product type." },
    ],
  },
  general: {
    slug: "general",
    title: "General Insurance",
    subtitle: "Protect your property, business assets, and liabilities with comprehensive coverage solutions.",
    heroImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    startingAt: "₹400/mo",
    whatTitle: "What general insurance do you need?",
    whatDescription:
      "General insurance covers a wide range of non-life risks including property, fire, and liability.",
    types: [
      { icon: Building, name: "Fire Insurance", description: "Protection against fire damage" },
      { icon: Building, name: "Property Insurance", description: "Cover for homes and buildings" },
      { icon: Building, name: "Marine Insurance", description: "Goods in transit protection" },
      { icon: Building, name: "Liability Insurance", description: "Third-party claim coverage" },
      { icon: Building, name: "Business Insurance", description: "Comprehensive business protection" },
      { icon: Building, name: "Cyber Insurance", description: "Data breach and cyber risk cover" },
    ],
    costTitle: "How much does general insurance cost?",
    costDescription:
      "General insurance premiums vary by coverage type. Most plans start from ₹400/month.",
    costFactors: ["Asset value", "Type of coverage", "Location of property", "Business type", "Claims history"],
    steps: [
      { title: "Assess your risks", description: "Identify the assets and risks you need to cover." },
      { title: "Get quotes", description: "Receive competitive quotes from multiple insurers." },
      { title: "Customize coverage", description: "Tailor your policy with relevant add-ons." },
      { title: "Activate policy", description: "Complete documentation and activate your coverage." },
    ],
    faqs: [
      { q: "What does general insurance cover?", a: "It covers non-life risks like property damage, fire, theft, liability, and more." },
      { q: "Is home insurance mandatory?", a: "Not legally mandatory, but highly recommended. Required by banks if you have a home loan." },
      { q: "How do I file a claim?", a: "Inform the insurer within the stipulated time, submit required documents, and follow up." },
      { q: "Can I insure a rented property?", a: "Yes, you can insure the contents and your liability as a tenant. Landlords insure the structure." },
    ],
  },
};

function FaqItem({ faq, index }: { faq: Faq; index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="border-b border-gray-100"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="pr-4 font-medium text-gray-900">{faq.q}</span>
        <ChevronRight
          className={`h-4 w-4 flex-shrink-0 text-gray-400 transition-transform ${
            isOpen ? "rotate-90" : ""
          }`}
        />
      </button>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="pb-5 text-sm leading-relaxed text-gray-500"
        >
          {faq.a}
        </motion.div>
      )}
    </motion.div>
  );
}

export function InsurancePage({ slug }: { slug: string }) {
  const data = insuranceData[slug];
  if (!data) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500">Insurance type not found.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-sm text-gray-400 sm:px-6 lg:px-8">
          <Link to="/" className="hover:text-red-500">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-gray-600">{data.title}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <p className="mb-2 text-sm text-gray-400">Starting at {data.startingAt}</p>
              <h1 className="mb-4 text-4xl font-extrabold text-gray-900 md:text-5xl">
                {data.title}
              </h1>
              <p className="mb-8 max-w-lg text-lg text-gray-500">{data.subtitle}</p>
              <div className="flex flex-wrap gap-3">
                <Button className="rounded-full bg-gradient-to-r from-red-500 to-pink-600 px-8 text-sm font-medium text-white hover:from-red-600 hover:to-pink-700">
                  Get a quote
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  className="rounded-full border-gray-200 px-6 text-sm text-gray-600 hover:border-red-300 hover:text-red-600"
                >
                  Learn more
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="overflow-hidden rounded-2xl"
            >
              <ImageWithFallback
                src={data.heroImage}
                alt={data.title}
                className="h-[360px] w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* What insurance do you need? */}
      <section className="bg-gray-50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <h2 className="mb-3 text-3xl font-bold text-gray-900">{data.whatTitle}</h2>
            <p className="mx-auto max-w-2xl text-gray-500">{data.whatDescription}</p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.types.map((type, i) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={type.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="group flex items-start gap-4 rounded-xl border border-gray-100 bg-white p-6 transition-all hover:border-red-200 hover:shadow-md"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-red-50">
                    <Icon className="h-5 w-5 text-red-500" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-gray-900">{type.name}</h3>
                    <p className="text-sm text-gray-500">{type.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cost section */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 text-3xl font-bold text-gray-900">{data.costTitle}</h2>
              <p className="mb-8 text-gray-500">{data.costDescription}</p>
              <ul className="space-y-3">
                {data.costFactors.map((factor) => (
                  <li key={factor} className="flex items-center gap-3 text-gray-600">
                    <Check className="h-4 w-4 flex-shrink-0 text-red-500" />
                    <span className="text-sm">{factor}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="flex h-56 w-56 items-center justify-center rounded-3xl bg-gray-50 shadow-sm">
                <div className="h-40 w-40">
                  <LottiePlayer src={LOTTIE.DOCUMENT} className="h-full w-full" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonial strip */}
      <section className="bg-gradient-to-r from-red-500 to-pink-600 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xl font-medium text-white md:text-2xl">
            "I trusted Saggio with my {data.title.toLowerCase()} and it was the best decision. Simple, fast, and reliable."
          </p>
          <p className="mt-4 text-sm text-red-100">— Satisfied Saggio Customer</p>
        </div>
      </section>

      {/* How to get started */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 text-center"
          >
            <h2 className="mb-3 text-3xl font-bold text-gray-900">
              How to get {data.title.toLowerCase()}
            </h2>
            <p className="text-gray-500">Four simple steps to get covered</p>
          </motion.div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {data.steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-lg font-bold text-red-500">
                  {i + 1}
                </div>
                <h3 className="mb-2 font-semibold text-gray-900">{step.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <h2 className="mb-3 text-3xl font-bold text-gray-900">
              {data.title} FAQs
            </h2>
          </motion.div>

          <div className="rounded-2xl border border-gray-100 bg-white px-6">
            {data.faqs.map((faq, i) => (
              <FaqItem key={faq.q} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-gray-100 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-6 flex justify-center">
            <div className="h-14 w-14">
              <LottiePlayer src={LOTTIE.SHIELD} className="h-full w-full" />
            </div>
          </div>
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Smart insurance for those
            <br />
            who matter most.
          </h2>
          <p className="mx-auto mb-8 max-w-lg text-gray-500">
            Get a quote in seconds. Get coverage in minutes.
          </p>
          <Button
            size="lg"
            className="group rounded-full bg-gradient-to-r from-red-500 to-pink-600 px-8 py-6 text-base font-semibold text-white shadow-lg shadow-red-200 hover:from-red-600 hover:to-pink-700"
          >
            Get a quote
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </section>
    </div>
  );
}
