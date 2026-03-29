import { AddPlayerForm } from "@/components/add-player-form";

export default function NewPlayerPage() {
  return (
    <main className="space-y-5">
      <section className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Add a new player</h1>
        <p className="max-w-2xl text-sm leading-6 text-slate-600">
          Keep the entry minimal for fast data capture. A stats record starts at zero and can be edited from the player profile.
        </p>
      </section>
      <AddPlayerForm />
    </main>
  );
}
