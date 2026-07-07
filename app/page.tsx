import { siteConfig } from '@/lib/config/site';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-24">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
          Black Grouse One
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          {siteConfig.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          A production-ready foundation for websites and web applications provisioned through Black Grouse One.
        </p>
      </section>
    </main>
  );
}
