import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Saggio literally saved my family. I didn't even know I needed coverage; when my father was hospitalized, within hours everything was handled. Great company!",
    name: "Rajesh Sharma",
    title: "Business Owner, Delhi",
  },
  {
    quote:
      "I'm a new small business owner, and this was my first time purchasing insurance. The process was incredibly easy and allowed me to select exactly what I needed.",
    name: "Priya Patel",
    title: "Startup Founder, Mumbai",
  },
  {
    quote:
      "Saggio made getting insured fast and stress-free. I needed flexible, reliable coverage for my contracting work. They delivered exactly that.",
    name: "Amit Kumar",
    title: "Contractor, Bangalore",
  },
  {
    quote:
      "After searching for days, I found Saggio and in a couple of clicks managed to obtain exactly what I needed at a great price. Highly recommend!",
    name: "Sneha Reddy",
    title: "Freelancer, Hyderabad",
  },
  {
    quote:
      "Absolutely love Saggio! Getting insurance was super easy and seamless. Everything was explained clearly and I could customize exactly what I needed.",
    name: "Vikram Singh",
    title: "Restaurant Owner, Jaipur",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section className="bg-gray-50 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative text-center">
          <Quote className="mx-auto mb-6 h-8 w-8 text-red-300" />

          <motion.blockquote
            key={current}
            initial={{ opacity: 0, x: direction * 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 30 }}
            transition={{ duration: 0.4 }}
            className="mb-8 text-xl font-medium leading-relaxed text-gray-800 md:text-2xl"
          >
            "{t.quote}"
          </motion.blockquote>

          <motion.div
            key={`author-${current}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <p className="font-semibold text-gray-900">{t.name}</p>
            <p className="text-sm text-gray-500">{t.title}</p>
          </motion.div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="rounded-full border border-gray-200 p-2 text-gray-400 transition-colors hover:border-red-300 hover:text-red-500"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current ? "w-6 bg-red-500" : "w-2 bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="rounded-full border border-gray-200 p-2 text-gray-400 transition-colors hover:border-red-300 hover:text-red-500"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
