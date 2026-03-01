import React from "react";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { LottiePlayer } from "./LottiePlayer";
import { LOTTIE } from "../constants/lottie";

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-white">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex justify-center"
        >
          <div className="h-20 w-20">
            <LottiePlayer src={LOTTIE.SHIELD} className="h-full w-full" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6 text-5xl font-extrabold leading-[1.1] tracking-tight text-gray-900 md:text-6xl lg:text-7xl"
        >
          Smart insurance{" "}
          <br className="hidden sm:block" />
          for those who{" "}
          <br className="hidden sm:block" />
          matter most.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mb-10 max-w-xl text-lg text-gray-500"
        >
          Get a quote in seconds. Get coverage in minutes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Button
            size="lg"
            className="group rounded-full bg-gradient-to-r from-red-500 to-pink-600 px-8 py-6 text-base font-semibold text-white shadow-lg shadow-red-200 transition-all hover:from-red-600 hover:to-pink-700 hover:shadow-xl hover:shadow-red-200"
          >
            Get a quote
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
