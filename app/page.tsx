import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 py-12">
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <section>
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-accent">SpiritOS</p>
          <h1 className="text-4xl font-bold md:text-5xl">Organize the people building a grassroots airline movement.</h1>
          <p className="mt-4 max-w-xl text-slate-300">
            A focused operating system for contributors to onboard, claim work, and drive execution across legal, engineering, operations, and growth.
          </p>
          <div className="mt-8 flex gap-3">
            <Link href="/dashboard" className="rounded-lg bg-accent px-5 py-3 font-semibold text-slate-900">Open dashboard</Link>
            <a href="#roles" className="rounded-lg border border-slate-700 px-5 py-3 font-semibold">Explore roles</a>
          </div>
        </section>
        <section id="roles" className="card">
          <h2 className="text-xl font-semibold">Contributor lanes</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-slate-300">
            {['Engineering','Legal','Marketing','Operations','Finance','Aviation/Ops','Investor'].map((role) => (
              <li key={role} className="rounded-md border border-slate-700 px-3 py-2">{role}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
