export function SectionHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal">Elenii OS</p>
      <h1 className="mt-2 text-2xl font-bold text-ink md:text-3xl">{title}</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 md:text-base">{description}</p>
    </div>
  );
}
