"use client";

import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { AboutHero } from "@/components/about/AboutHero";
import { BrandPhilosophy } from "@/components/about/BrandPhilosophy";
import { BrandPromise } from "@/components/about/BrandPromise";
import { BrandValues } from "@/components/about/BrandValues";
import { CareCategories } from "@/components/about/CareCategories";
import { ExploreCollections } from "@/components/about/ExploreCollections";
import { LifestyleStory } from "@/components/about/LifestyleStory";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F8F3F5] text-[#351018]">
      <SiteHeader />

      <AboutHero />
      <BrandPhilosophy />
      <BrandValues />
      <CareCategories />
      <LifestyleStory />
      <BrandPromise />
      <ExploreCollections />

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">LOWKEY ✦</div>
            <p>
              Beauty, healthcare and everyday wellness essentials. A little
              care, at your own pace.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/shop">Shop all</Link>
            <Link href="/collections/skincare">Skincare</Link>
            <Link href="/collections/healthcare">Healthcare</Link>
          </div>
          <div>
            <h4>Company</h4>
            <Link href="/about">About Us</Link>
            <Link href="/">Home</Link>
          </div>
          <div>
            <h4>Say hello</h4>
            <a href="mailto:hello@lowkey.example">hello@lowkey.example</a>
            <p>We&apos;d love to hear from you.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 LOWKEY. All rights reserved.</span>
          <span>Made for your everyday moments.</span>
        </div>
      </footer>
    </main>
  );
}
