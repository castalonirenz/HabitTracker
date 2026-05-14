"use client";

import {
  decrementCompletedToday,
  incrementCompletedToday,
  resetCompletedToday,
} from "@/lib/features/habits/habitsSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";

export function HabitCounter() {
  const dispatch = useAppDispatch();
  const completedToday = useAppSelector(
    (state) => state.habits.completedToday,
  );

  return (
    <section className="flex w-full max-w-sm flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Completed today
        </p>
        <p className="mt-2 text-5xl font-semibold text-zinc-950 dark:text-zinc-50">
          {completedToday}
        </p>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          className="h-10 flex-1 rounded-md bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-300"
          onClick={() => dispatch(incrementCompletedToday())}
        >
          Add
        </button>
        <button
          type="button"
          className="h-10 flex-1 rounded-md border border-zinc-300 px-4 text-sm font-medium text-zinc-950 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
          onClick={() => dispatch(decrementCompletedToday())}
        >
          Remove
        </button>
        <button
          type="button"
          className="h-10 rounded-md border border-zinc-300 px-4 text-sm font-medium text-zinc-950 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
          onClick={() => dispatch(resetCompletedToday())}
        >
          Reset
        </button>
      </div>
    </section>
  );
}
