export default function SectionIntro({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="mb-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
      <div>
        <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
          {eyebrow}
        </p>
        <h2 className="text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-5xl">
          {title}
        </h2>
      </div>

      <p className="max-w-2xl text-lg leading-8 text-slate-600 lg:ml-auto">
        {desc}
      </p>
    </div>
  );
}