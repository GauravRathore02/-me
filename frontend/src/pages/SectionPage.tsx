type SectionPageProps = {
  title: string;
  subtitle: string;
  items: string[];
};

export function SectionPage({ title, subtitle, items }: SectionPageProps) {
  return (
    <section>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-1 text-slate-600">{subtitle}</p>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900">Quick checklist</h2>
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2 text-slate-700">
              <span className="inline-flex h-2 w-2 rounded-full bg-indigo-600" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
