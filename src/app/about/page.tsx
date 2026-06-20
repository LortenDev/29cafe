import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about 29 Cafe & Eatery — a Vietnamese-Australian family cafe serving the Curtin community for over 10 years.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-12 sm:pt-16 pb-6 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl text-green-dark">About Us</h1>
          <p className="font-body text-foreground/60 text-lg mt-4">
            A family tradition, rooted in community
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <SectionHeading title="A Family Tradition" />
              <div className="font-body text-base sm:text-lg leading-relaxed text-foreground/80 space-y-4">
                <p>
                  29 Cafe & Eatery is proudly run by a local Vietnamese-Australian
                  family who have called Curtin home for over 10 years. What started
                  as a dream to share the flavours of Vietnam with their neighbours
                  has grown into a beloved community gathering spot.
                </p>
                <p>
                  Every dish on our menu tells a story — from our grandmother&apos;s
                  phở recipe, slow-cooked for 12 hours, to our signature bánh mì
                  that blends traditional Vietnamese fillings with locally sourced
                  bread.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/viet-coffee.png"
                alt="Vietnamese drip coffee at 29 Cafe"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 bg-gold/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden order-2 md:order-1">
              <Image
                src="/images/big-breakfast.png"
                alt="Big breakfast at 29 Cafe"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <SectionHeading title="Our Food" />
              <div className="font-body text-base sm:text-lg leading-relaxed text-foreground/80 space-y-4">
                <p>
                  At 29, we believe great food brings people together. Our menu
                  bridges two cultures — authentic Vietnamese cuisine meets
                  Australian cafe culture. Whether it&apos;s a hearty big
                  breakfast with all the trimmings or a fragrant bowl of bún bò
                  Huế, everything is prepared fresh with care.
                </p>
                <p>
                  We source quality ingredients and prepare everything in-house,
                  from our pickled vegetables to our home-made special sauces.
                  It&apos;s the kind of food we serve our own family.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <SectionHeading title="Part of the Community" />
              <div className="font-body text-base sm:text-lg leading-relaxed text-foreground/80 space-y-4">
                <p>
                  More than just a cafe, 29 is a place where neighbours become
                  friends over a cup of coffee. We&apos;re proud to be part of
                  the Curtin community and grateful for the support our
                  regulars have shown us over the years.
                </p>
                <p>
                  Open 7 days a week, we&apos;re here for your early morning
                  coffee, your weekend brunch with friends, and your midweek
                  dinner with family. Everyone is welcome at our table.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/images/banh-mi-spread.png"
                alt="A spread of bánh mì and tea"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-green-dark text-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl">Come Visit Us</h2>
          <p className="font-body text-cream/70 text-lg mt-4">
            3-5/1 Curtin Pl, Curtin ACT 2605
          </p>
          <Link
            href="/menu"
            className="inline-block mt-8 px-8 py-3.5 bg-cream text-green-dark font-body font-medium text-sm uppercase tracking-wider rounded-full hover:bg-gold transition-colors"
          >
            View Our Menu
          </Link>
        </div>
      </section>
    </>
  );
}
