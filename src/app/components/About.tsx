import { motion } from "motion/react";
import { CheckCircle2, Target, Award, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import React from "react";
const features = [
  {
    icon: Target,
    title: "Customer-Centric Approach",
    description:
      "We prioritize your needs and provide personalized insurance solutions",
  },
  {
    icon: Award,
    title: "Trusted Expertise",
    description:
      "Years of experience in the insurance industry with proven track record",
  },
  {
    icon: Users,
    title: "Wide Network",
    description:
      "Partnerships with leading insurance providers across the country",
  },
];

export function About() {
  return (
    <section id="about" className="bg-white py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative h-[600px] overflow-hidden rounded-3xl shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1740818576358-7596eb883cf3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbnN1cmFuY2UlMjBhZ2VudCUyMGNvbnN1bHRhdGlvbnxlbnwxfHx8fDE3NzIyMDQwMDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional insurance consultation"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 -z-10 h-64 w-64 rounded-full bg-red-200 opacity-50 blur-3xl" />
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <div className="mb-4 inline-block rounded-full bg-red-50 px-4 py-2 text-sm text-red-600">
                About Saggio
              </div>
              <h2 className="mb-4 text-4xl font-bold text-gray-900 md:text-5xl">
                Your Trusted Insurance Partner
              </h2>
              <p className="text-lg text-gray-600">
                At Saggio, we understand that insurance is not just about
                policies and premiums—it's about protecting your dreams,
                securing your family's future, and providing peace of mind.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-gray-600">
                With years of expertise in the insurance industry, we have built
                a reputation for excellence, integrity, and customer
                satisfaction. Our team of dedicated professionals works
                tirelessly to ensure that you receive the best coverage at
                competitive rates.
              </p>
              <p className="text-gray-600">
                We partner with leading insurance providers to offer you a wide
                range of options, from life and health insurance to motor,
                travel, and investment plans. Whatever your needs, we have the
                right solution for you.
              </p>
            </div>

            <div className="space-y-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex gap-4 rounded-xl bg-gray-50 p-4 shadow-sm"
                  >
                    <div className="flex-shrink-0">
                      <div className="rounded-lg bg-red-50 p-3">
                        <Icon className="h-6 w-6 text-red-500" />
                      </div>
                    </div>
                    <div>
                      <h3 className="mb-1 font-semibold text-gray-900">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-700">
                  Transparent Process
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-700">Quick Claims</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-700">Expert Guidance</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
