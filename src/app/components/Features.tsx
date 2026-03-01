import React from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { LottiePlayer } from "./LottiePlayer";
import { LOTTIE } from "../constants/lottie";

const features = [
  {
    label: "SIMPLE",
    title: "Fewer questions. More options.",
    description:
      "Buy a policy online, in the app, or over the phone in minutes. Get covered before the other guys even call you back.",
    cta: "Get started",
    lottie: LOTTIE.DOCUMENT,
    reverse: false,
  },
  {
    label: "SCALABLE",
    title: "Any size. Every stage.",
    description:
      "Get coverage by the job, month, or year. Choose how you pay, then upgrade when your needs grow.",
    cta: "Explore plans",
    lottie: LOTTIE.TRUST,
    reverse: true,
  },
  {
    label: "FLEXIBLE",
    title: "Total control. Seamless edits.",
    description:
      "Modify, pause, or cancel instantly whether life slows down or picks up. Your policy adapts to you.",
    cta: "Learn more",
    lottie: LOTTIE.MESSAGE,
    reverse: false,
  },
];

export function Features() {
  return (
    <section className="bg-gray-50 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-24 md:space-y-32">
          {features.map((feat, i) => (
            <motion.div
              key={feat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className={`grid items-center gap-12 lg:grid-cols-2 ${
                feat.reverse ? "lg:direction-rtl" : ""
              }`}
            >
              <div className={feat.reverse ? "order-2 lg:order-1" : ""}>
                <span className="mb-3 inline-block text-xs font-bold uppercase tracking-widest text-red-500">
                  {feat.label}
                </span>
                <h3 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
                  {feat.title}
                </h3>
                <p className="mb-8 max-w-md text-lg leading-relaxed text-gray-500">
                  {feat.description}
                </p>
                <Button className="rounded-full bg-gradient-to-r from-red-500 to-pink-600 px-8 text-sm font-medium text-white hover:from-red-600 hover:to-pink-700">
                  {feat.cta}
                </Button>
              </div>

              <div
                className={`flex justify-center ${
                  feat.reverse ? "order-1 lg:order-2" : ""
                }`}
              >
                <div className="flex h-56 w-56 items-center justify-center rounded-3xl bg-white shadow-sm md:h-64 md:w-64">
                  <div className="h-40 w-40 md:h-48 md:w-48">
                    <LottiePlayer src={feat.lottie} className="h-full w-full" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
