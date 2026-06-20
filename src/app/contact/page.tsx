import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import HoursTable from "@/components/HoursTable";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Find us at Curtin Place, Curtin ACT. View our opening hours, phone number, and directions to 29 Cafe & Eatery.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-12 sm:pt-16 pb-6 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl text-green-dark">Contact Us</h1>
          <p className="font-body text-foreground/60 text-lg mt-4">
            We&apos;d love to hear from you
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div className="space-y-10">
              <div>
                <SectionHeading title="Find Us" />
                <div className="font-body text-base space-y-4">
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 mt-0.5 text-green-dark shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <div>
                      <p className="font-medium text-foreground">{business.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 mt-0.5 text-green-dark shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    <a
                      href={business.phoneHref}
                      className="font-medium text-green-dark hover:text-green transition-colors"
                    >
                      {business.phone}
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 mt-0.5 text-green-dark shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                    <a
                      href={business.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-green-dark hover:text-green transition-colors"
                    >
                      {business.instagram.handle}
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <SectionHeading title="Opening Hours" />
                <HoursTable />
              </div>
            </div>

            <div className="relative aspect-video lg:aspect-auto lg:min-h-[500px] rounded-2xl overflow-hidden border border-gold">
              <iframe
                src="https://maps.google.com/maps?q=29+Cafe+%26+Eatery,+Curtin+Place,+Curtin+ACT+2605&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="29 Cafe & Eatery location on Google Maps"
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
