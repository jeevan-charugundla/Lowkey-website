"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EditorialHeading } from "@/components/EditorialHeading";

export function AboutHero() {
  return (
    <section
      aria-label="Our Story"
      className="relative w-full overflow-hidden bg-[#F8F3F5]"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col lg:min-h-[520px] lg:flex-row lg:items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex w-full flex-col items-start justify-center px-6 pb-8 pt-10 sm:px-10 sm:pt-12 lg:w-[46%] lg:py-16 lg:pl-14 lg:pr-6"
        >
          <div className="flex items-center gap-3">
            <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#570819]">
              OUR STORY
            </span>
            <span className="h-px w-10 bg-[#C69A83]" aria-hidden="true" />
          </div>

          <EditorialHeading
            as="h1"
            align="left"
            tone="burgundy"
            primary="Care that"
            accent="feels like you."
            underlineAccent
            className="mt-4"
          />

          <p className="mt-4 max-w-[430px] font-manrope text-[15px] leading-[1.7] text-[#351018]/85 sm:text-[16px]">
            Thoughtful everyday beauty and healthcare essentials that fit into
            your life, not the other way around.
          </p>

          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#570819] px-7 py-3.5 font-manrope text-[12px] font-semibold uppercase tracking-[0.12em] text-[#F7EBDD] shadow-[0_8px_22px_rgba(87,8,25,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#351018]"
          >
            <span>Explore Our Collection</span>
            <ArrowRight size={15} />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full lg:w-[54%]"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[520px]">
            <Image
              src="/images/hero-lowkey.jpg"
              alt="Woman in a natural self-care setting with LOWKEY Gentle Face Wash, Vitamin C Face Serum and Hydrating Face Moisturizer"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 54vw"
              className="object-cover object-[66%_bottom] lg:object-[74%_bottom]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#F8F3F5] to-transparent lg:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#F8F3F5] via-[#F8F3F5]/45 to-transparent lg:block"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
