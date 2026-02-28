const registrySteps = [
  "Create a registry",
  "Add items",
  "Share with guests",
  "Track gifts",
];

export default function RegistryPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
          Registry
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Celebrate with a custom registry
        </h1>
      </div>

      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {registrySteps.map((step, index) => (
            <div key={step} className="rounded-2xl border border-slate-200 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                Step {index + 1}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">{step}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
