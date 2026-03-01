import React from "react";
import { motion } from "motion/react";
import { Heart, Stethoscope, Car, Plane, TrendingUp, Building, ArrowRight } from "lucide-react";
import { Link } from "react-router";

const coverageItems = [
  {
    icon: Heart,
    title: "Life Insurance",
    description:
      "Protects your family's financial future with comprehensive term and endowment plans.",
    href: "/insurance/life",
  },
  {
    icon: Stethoscope,
    title: "Health Insurance",
    description:
      "Complete healthcare coverage for individuals and families, including critical illness.",
    href: "/insurance/health",
  },
  {
    icon: Car,
    title: "Motor Insurance",
    description:
      "Comprehensive and third-party coverage for cars, two-wheelers, and commercial vehicles.",
    href: "/insurance/motor",
  },
  {
    icon: Building,
    title: "General Insurance",
    description:
      "Protect your property, business assets, and liabilities with tailored coverage.",
    href: "/insurance/general",
  },
  {
    icon: Plane,
    title: "Travel Insurance",
    description:
      "Travel with confidence—domestic, international, student, and family plans available.",
    href: "/insurance/travel",
  },
  {
    icon: TrendingUp,
    title: "Investment Plans",
    description:
      "Grow your wealth with ULIPs, retirement plans, and smart savings solutions.",
    href: "/insurance/investment",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Get covered. Get going.
          </h2>
          <p className="mx-auto max-w-2xl text-gray-500">
            Saggio's most popular coverage offerings through A-Rated partners include:
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coverageItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Link
                  to={item.href}
                  className="group flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-8 transition-all hover:border-red-200 hover:shadow-lg"
                >
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 transition-colors group-hover:bg-red-100">
                    <Icon className="h-6 w-6 text-red-500" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-gray-500">
                    {item.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-red-500 transition-colors group-hover:text-red-600">
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
