export function CommonProblems({ problems }: { problems: string[] }) {
  if (!problems.length) return null;
  return (
    <section className="bg-slate-50 py-12">
      <div className="container-page">
        <h2 className="text-2xl font-bold text-slate-900">Common Signs You Need Service</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {problems.map((problem) => (
            <li key={problem} className="flex items-start gap-2 text-slate-700">
              <span className="mt-1 text-brand">•</span>
              <span>{problem}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
