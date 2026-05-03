'use client';

import { useMemo, useState } from 'react';
import { initialTasks, type Task, type TaskColumn } from '@/data/mock';

const columns: TaskColumn[] = ['Urgent', 'Strategy', 'Build', 'Marketing', 'Done'];

export function TaskBoard() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const grouped = useMemo(
    () => columns.map((column) => ({ column, items: tasks.filter((task) => task.column === column) })),
    [tasks]
  );

  const claimTask = (id: number) => {
    setTasks((curr) =>
      curr.map((task) =>
        task.id === id && !task.claimedBy ? { ...task, claimedBy: 'You' } : task
      )
    );
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {grouped.map(({ column, items }) => (
        <section key={column} className="card min-h-56">
          <h3 className="mb-3 font-semibold text-accent">{column}</h3>
          <div className="space-y-3">
            {items.map((task) => (
              <article key={task.id} className="rounded-lg border border-slate-700 bg-slate-900/80 p-3">
                <p className="font-medium">{task.title}</p>
                <p className="mt-1 text-xs text-slate-400">{task.role} · {task.difficulty}</p>
                <button
                  onClick={() => claimTask(task.id)}
                  disabled={Boolean(task.claimedBy)}
                  className="mt-3 w-full rounded-md bg-accent px-2 py-1 text-xs font-semibold text-slate-900 disabled:cursor-not-allowed disabled:bg-slate-600"
                >
                  {task.claimedBy ? `Claimed by ${task.claimedBy}` : 'Claim task'}
                </button>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
