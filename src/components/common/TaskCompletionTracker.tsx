import React from 'react';
import { DailyTask } from '../../types';
import { CheckCircle2, Clock, AlertCircle, Plus } from 'lucide-react';

interface Props {
  tasks: DailyTask[];
  onToggleTask?: (taskId: string) => void;
  isAdmin?: boolean;
  onAddTask?: () => void;
}

export const TaskCompletionTracker: React.FC<Props> = ({
  tasks,
  onToggleTask,
  isAdmin = false,
  onAddTask
}) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'COMPLETED').length;
  const overdue = tasks.filter((t) => t.status === 'OVERDUE').length;
  const pending = tasks.filter((t) => t.status === 'PENDING').length;

  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="rounded-xl border border-zinc-800/80 charcoal-card p-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-100">
              Daily Task & Target Completion Tracker
            </h3>
            <span
              className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                percentage === 100
                  ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/40'
                  : overdue > 0
                  ? 'bg-rose-950/80 text-rose-400 border border-rose-500/40'
                  : 'bg-zinc-800 text-zinc-300'
              }`}
            >
              {percentage}% Complete
            </span>
          </div>
          <p className="text-xs text-zinc-400 mt-0.5">
            Today's publishing and growth milestones across teams
          </p>
        </div>

        {isAdmin && onAddTask && (
          <button
            onClick={onAddTask}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--platinum-frosting)] text-black text-xs font-bold uppercase tracking-wider hover:bg-[var(--platinum-frosting)]/90 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Task</span>
          </button>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-900 border border-zinc-800">
          <div
            className="h-full bg-gradient-to-r from-[var(--platinum-frosting)] to-emerald-400 transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Status Counts */}
        <div className="mt-2.5 flex items-center justify-between text-xs text-zinc-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Completed: <strong className="text-zinc-200">{completed}</strong></span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>Pending: <strong className="text-zinc-200">{pending}</strong></span>
            </span>
            {overdue > 0 && (
              <span className="flex items-center gap-1.5 text-rose-400">
                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                <span>Overdue: <strong>{overdue}</strong></span>
              </span>
            )}
          </div>
          <span className="text-zinc-500 font-mono">Total: {total}</span>
        </div>
      </div>

      {/* Task List */}
      <div className="divide-y divide-zinc-800/80">
        {tasks.map((task) => {
          const isDone = task.status === 'COMPLETED';
          const isOverdue = task.status === 'OVERDUE';

          return (
            <div
              key={task.id}
              className="py-3 flex items-start justify-between gap-3 group"
            >
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <button
                  disabled={!isAdmin || !onToggleTask}
                  onClick={() => onToggleTask && onToggleTask(task.id)}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                    isDone
                      ? 'bg-emerald-950 border-emerald-500 text-emerald-400'
                      : isOverdue
                      ? 'border-rose-500/60 text-rose-500'
                      : 'border-zinc-700 bg-zinc-900 text-transparent hover:border-zinc-500'
                  } ${!isAdmin ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h4
                      className={`text-xs font-semibold truncate ${
                        isDone ? 'text-zinc-400 line-through' : 'text-zinc-200'
                      }`}
                    >
                      {task.title}
                    </h4>

                    {task.assignedAccountName && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-zinc-800/80 text-[var(--platinum-frosting)] border border-zinc-700/50">
                        {task.assignedAccountName}
                      </span>
                    )}
                  </div>

                  {task.description && (
                    <p className="text-[11px] text-zinc-500 mt-0.5 truncate">
                      {task.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Status Badge */}
              <div className="shrink-0 text-right">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                    isDone
                      ? 'bg-emerald-950/60 text-emerald-400 border-emerald-500/30'
                      : isOverdue
                      ? 'bg-rose-950/60 text-rose-400 border-rose-500/30'
                      : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                  }`}
                >
                  {isDone && <CheckCircle2 className="w-3 h-3" />}
                  {isOverdue && <AlertCircle className="w-3 h-3" />}
                  {!isDone && !isOverdue && <Clock className="w-3 h-3" />}
                  <span>{task.status}</span>
                </span>
                <div className="text-[10px] text-zinc-500 font-mono mt-0.5">
                  Due: {task.dueDate}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
