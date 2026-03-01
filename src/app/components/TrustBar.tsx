import React from "react";
import { motion } from "motion/react";
import { Star, Shield, Award, Users } from "lucide-react";

const stats = [
  { icon: Users, label: "Activities Offered", value: "1,000+" },
  { icon: Shield, label: "Rated Insurance", value: "A" },
  { icon: Star, label: "Reviews", value: "10k+" },
  { icon: Award, label: "BBB Rating", value: "A+" },
];

export function TrustBar() {
  return (
    <section className="border-y border-gray-100 bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 text-center text-sm font-medium text-gray-400"
        >
          Trusted by over 10,000 clients like you:
        </motion.p>

        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col items-center gap-2 text-center"
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-red-500" />
                  <span className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </span>
                </div>
                <span className="text-sm text-gray-500">{stat.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
