import Link from "next/link";
import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import HoursTable from "@/components/HoursTable";
import { business } from "@/data/business";

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            title="Our Story"
            className="flex flex-col items-center [&>div]:mx-auto"
          />
          <p className="font-body text-lg leading-relaxed text-foreground/80">
            29 Cafe & Eatery is a family-run Vietnamese-Australian cafe nestled
            in the heart of Curtin. For over 10 years, we&apos;ve been serving
            our community with authentic Vietnamese dishes alongside Australian
            cafe favourites — from steaming bowls of phở to freshly baked
            croissants.
          </p>
          <p className="font-body text-lg leading-relaxed text-foreground/80 mt-4">
            Whether you&apos;re stopping by for your morning coffee, a bánh mì
            lunch, or a family dinner — you&apos;re always welcome at 29.
          </p>
          <Link
            href="/about"
            className="inline-block mt-8 font-body text-green-dark font-medium hover:text-green transition-colors border-b border-green-dark hover:border-green"
          >
            Learn more about us
          </Link>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-gold/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden md:col-span-1">
              <Image
                src="/images/pho.png"
                alt="A bowl of phở"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden hidden md:block">
              <Image
                src="/images/latte-art.png"
                alt="Latte art"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden hidden md:block">
              <Image
                src="/images/banh-mi-spread.png"
                alt="A selection of bánh mì"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Visit Us" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div>
              <h3 className="text-xl text-green-dark mb-4">Opening Hours</h3>
              <HoursTable compact />
            </div>
            <div>
              <h3 className="text-xl text-green-dark mb-4">Find Us</h3>
              <div className="font-body text-base space-y-2">
                <p>{business.address}</p>
                <p>
                  <a
                    href={business.phoneHref}
                    className="text-green-dark hover:text-green transition-colors"
                  >
                    {business.phone}
                  </a>
                </p>
                <Link
                  href="/contact"
                  className="inline-block mt-4 text-green-dark font-medium hover:text-green transition-colors border-b border-green-dark hover:border-green"
                >
                  Get directions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
