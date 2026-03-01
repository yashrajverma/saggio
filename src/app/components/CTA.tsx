import React from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { LottiePlayer } from "./LottiePlayer";
import { LOTTIE } from "../constants/lottie";

export function CTA() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-6 flex justify-center">
            <div className="h-16 w-16">
              <LottiePlayer src={LOTTIE.SHIELD} className="h-full w-full" />
            </div>
          </div>

          <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-5xl">
            Smart insurance for those
            <br />
            who matter most.
          </h2>
          <p className="mx-auto mb-10 max-w-lg text-gray-500">
            Get a quote in seconds. Get coverage in minutes.
          </p>

          <Button
            size="lg"
            className="group rounded-full bg-gradient-to-r from-red-500 to-pink-600 px-8 py-6 text-base font-semibold text-white shadow-lg shadow-red-200 hover:from-red-600 hover:to-pink-700 hover:shadow-xl hover:shadow-red-200"
          >
            Get a quote
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-gray-400">
            <span>Backed by A-Rated Insurance</span>
            <span className="hidden sm:inline">·</span>
            <span>50+ Insurance Partners</span>
            <span className="hidden sm:inline">·</span>
            <span>10,000+ policies sold</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
