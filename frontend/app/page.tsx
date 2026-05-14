import { HabitCounter } from "./habit-counter";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-6 py-16 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center gap-10 text-center sm:items-start sm:text-left">
        <div className="flex flex-col gap-4">
          <p className="text-sm font-medium uppercase text-zinc-500 dark:text-zinc-400">
            Habit Tracker
          </p>
          <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Basic Redux state with persisted habit progress.
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            The counter below dispatches Redux actions and stores the reducer
            state in local storage through redux-persist.
          </p>
        </div>
        <HabitCounter />
      </main>
    </div>
  );
}
