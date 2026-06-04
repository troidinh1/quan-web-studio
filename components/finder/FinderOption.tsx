import { CheckCircle2 } from "lucide-react";

type FinderOptionProps = {
  label: string;
  description?: string;
  active: boolean;
  onClick: () => void;
};

export default function FinderOption({
  label,
  description,
  active,
  onClick,
}: FinderOptionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group w-full rounded-2xl border p-4 text-left transition duration-200 hover:-translate-y-1 ${
        active
          ? "border-blue-500 bg-blue-50 shadow-lg shadow-blue-500/10"
          : "border-slate-200 bg-white hover:border-blue-200 hover:bg-blue-50/50"
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
            active
              ? "border-blue-600 bg-blue-600 text-white"
              : "border-slate-300 bg-white text-transparent group-hover:border-blue-400"
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
        </div>

        <div>
          <p className="font-black text-slate-950">{label}</p>

          {description ? (
            <p className="mt-1 text-sm font-semibold leading-6 text-slate-500">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </button>
  );
}