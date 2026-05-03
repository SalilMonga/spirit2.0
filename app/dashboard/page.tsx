'use client';

import { useMemo, useState } from 'react';
import { contributors, roles, type Role } from '@/data/mock';
import { TaskBoard } from '@/components/TaskBoard';

export default function DashboardPage() {
  const [name, setName] = useState('');
  const [selectedRole, setSelectedRole] = useState<Role>('Engineering');

  const leaderboard = useMemo(() => [...contributors].sort((a, b) => b.points - a.points), []);

  const totalClaims = contributors.reduce((sum, c) => sum + c.claimed, 0);
  const totalDone = contributors.reduce((sum, c) => sum + c.completed, 0);

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8">
      <header className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold">SpiritOS Dashboard</h1>
          <p className="text-slate-400">Mock-only POC ready for Supabase auth + data models later.</p>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-4">
        <div className="card"><p className="text-sm text-slate-400">Contributors</p><p className="text-3xl font-semibold">{contributors.length}</p></div>
        <div className="card"><p className="text-sm text-slate-400">Claimed tasks</p><p className="text-3xl font-semibold">{totalClaims}</p></div>
        <div className="card"><p className="text-sm text-slate-400">Completed</p><p className="text-3xl font-semibold">{totalDone}</p></div>
        <div className="card"><p className="text-sm text-slate-400">Avg points</p><p className="text-3xl font-semibold">{Math.round(leaderboard.reduce((s,c)=>s+c.points,0)/leaderboard.length)}</p></div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="card lg:col-span-1">
          <h2 className="text-lg font-semibold">Contributor onboarding</h2>
          <div className="mt-4 space-y-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2" />
            <select value={selectedRole} onChange={(e) => setSelectedRole(e.target.value as Role)} className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2">
              {roles.map((role) => <option key={role} value={role}>{role}</option>)}
            </select>
            <button className="w-full rounded-md bg-accent px-3 py-2 font-semibold text-slate-900">Join as {selectedRole}</button>
          </div>
        </div>

        <div className="card lg:col-span-2">
          <h2 className="text-lg font-semibold">Founding contributor badge</h2>
          <div className="mt-4 max-w-sm rounded-xl border border-emerald-400/40 bg-gradient-to-br from-emerald-500/20 to-slate-900 p-4">
            <p className="text-xs uppercase tracking-widest text-emerald-300">Founding Contributor</p>
            <p className="mt-2 text-2xl font-bold">{name || 'Your Name Here'}</p>
            <p className="text-sm text-slate-300">Role: {selectedRole}</p>
          </div>
        </div>
      </section>

      <section className="card">
        <h2 className="mb-4 text-lg font-semibold">Task board</h2>
        <TaskBoard />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-3 text-lg font-semibold">Leaderboard</h2>
          <ol className="space-y-2">
            {leaderboard.map((c, idx) => (
              <li key={c.id} className="flex items-center justify-between rounded-md border border-slate-700 px-3 py-2">
                <span>{idx + 1}. {c.name} <span className="text-xs text-slate-400">({c.role})</span></span>
                <span className="font-semibold text-accent">{c.points} pts</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="card">
          <h2 className="mb-3 text-lg font-semibold">Contributor stats</h2>
          <div className="space-y-2">
            {contributors.map((c) => (
              <div key={c.id} className="rounded-md border border-slate-700 px-3 py-2">
                <p className="font-medium">{c.name} {c.founder ? <span className="text-xs text-emerald-300">★ Founder</span> : null}</p>
                <p className="text-sm text-slate-400">Claimed {c.claimed} · Completed {c.completed}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
