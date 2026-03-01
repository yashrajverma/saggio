import { motion } from "motion/react";
import {
  Shield,
  Clock,
  HeadphonesIcon,
  Award,
  Percent,
  FileCheck,
} from "lucide-react";
import { LottiePlayer } from "./LottiePlayer";
import { LOTTIE } from "../constants/lottie";
import React from "react";
const benefits = [
  {
    icon: Shield,
    title: "Comprehensive Coverage",
    description: "Wide range of insurance products from trusted providers",
  },
  {
    icon: Percent,
    title: "Competitive Premiums",
    description: "Best rates in the market with maximum benefits",
  },
  {
    icon: Clock,
    title: "Quick Processing",
    description: "Fast policy issuance and hassle-free documentation",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Round-the-clock customer service and assistance",
  },
  {
    icon: FileCheck,
    title: "Easy Claims",
    description: "Simplified claims process with 99.8% settlement rate",
  },
  {
    icon: Award,
    title: "Expert Advisors",
    description: "Professional guidance from certified insurance experts",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-gradient-to-br from-amber-50 to-orange-50 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="mx-auto mb-6 flex justify-center">
            <div className="h-28 w-28">
              <LottiePlayer src={LOTTIE.TRUST} className="h-full w-full" />
            </div>
          </div>
          <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
            Why Choose Saggio?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            We're committed to providing exceptional insurance solutions with
            unmatched service
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group text-center"
              >
                <div className="mb-6 flex justify-center">
                  <div className="rounded-2xl bg-white p-6 shadow-md transition-transform group-hover:scale-110">
                    <Icon className="h-10 w-10 text-red-500" />
                  </div>
                </div>
                <h3 className="mb-3 text-xl font-bold text-gray-900">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
