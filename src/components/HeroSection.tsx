import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative min-h-[70vh] sm:min-h-[80vh] flex items-center justify-center overflow-hidden">
      <Image
        src="/images/hero.jpg"
        alt="29 Cafe & Eatery — Vietnamese-Australian cuisine"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-green-dark/40" />

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl">
        <p className="font-body text-cream/90 text-sm sm:text-base uppercase tracking-[0.2em] mb-4">
          Welcome to
        </p>
        <h1 className="text-5xl sm:text-7xl text-cream leading-tight">
          29 Cafe & Eatery
        </h1>
        <p className="font-body text-cream/80 text-lg sm:text-xl mt-6 max-w-xl mx-auto">
          Vietnamese-Australian flavours in the heart of Curtin
        </p>
        <Link
          href="/menu"
          className="inline-block mt-10 px-8 py-3.5 bg-cream text-green-dark font-body font-medium text-sm uppercase tracking-wider rounded-full hover:bg-gold transition-colors"
        >
          View Our Menu
        </Link>
      </div>
    </section>
  );
}
