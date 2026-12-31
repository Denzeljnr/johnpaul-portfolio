export default function MetricsRow({ metrics }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {metrics.map((m, i) => (
        <div key={m._key || i} className="flex flex-col-reverse rounded-xl bg-desk p-5 text-on-desk">
          <dt className="mt-1 text-sm">{m.label}</dt>
          <dd className="font-display text-2xl font-bold">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}
