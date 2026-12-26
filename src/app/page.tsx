import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="text-2xl font-bold tracking-wider text-[var(--brand-primary)]">
          COOL DAY <span className="text-sm font-normal text-gray-500">HVAC</span>
        </div>
        <Link
          href="/rfq"
          className="rounded-full bg-[var(--brand-accent)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--brand-primary)] transition"
        >
          Request Quote
        </Link>
      </header>

      <section className="relative overflow-hidden px-6 py-20 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="inline-block rounded-full bg-[var(--surface)] px-4 py-1.5 text-xs font-semibold text-[var(--brand-primary)] uppercase tracking-wide">
            Addis Ababa • Corporate & VIP Supply
          </span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Industrial <span className="text-[var(--brand-primary)]">HVAC</span> & Cold Room Solutions
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-lg">
            Premier importer of cold rooms, commercial ACs, compressors (Bitzer, Danfoss, Copeland), and refrigerant gases for Ethiopia’s leading organizations.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/rfq"
              className="rounded-full bg-[var(--brand-primary)] px-8 py-3.5 text-white font-medium hover:opacity-90 transition"
            >
              Request a Quote
            </Link>
            <Link
              href="/products"
              className="rounded-full border border-[var(--brand-primary)] px-8 py-3.5 text-[var(--brand-primary)] font-medium hover:bg-[var(--surface)] transition"
            >
              Browse Products
            </Link>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="w-full max-w-md h-96 rounded-t-full bg-[var(--brand-primary)] p-8 flex flex-col justify-end text-white shadow-xl">
            <p className="text-sm uppercase tracking-widest opacity-80">Cold Room Showcase</p>
            <h2 className="text-2xl font-bold mt-1">Exploded-View Coming Next</h2>
            <p className="text-sm opacity-90 mt-2">
              Here we will add your transparent product photos with GSAP scroll animation.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
