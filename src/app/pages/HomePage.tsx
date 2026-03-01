import React from "react";
import { Hero } from "../components/Hero";
import { TrustBar } from "../components/TrustBar";
import { Testimonials } from "../components/Testimonials";
import { Services } from "../components/Services";
import { Features } from "../components/Features";
import { CTA } from "../components/CTA";

export function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Testimonials />
      <Services />
      <Features />
      <CTA />
    </>
  );
}
