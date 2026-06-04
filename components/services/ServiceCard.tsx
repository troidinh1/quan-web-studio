import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Sparkles,
  Wallet,
} from "lucide-react";
import type { Service } from "@/types/service";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-blue-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10">
      <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-blue-50 opacity-0 transition group-hover:opacity-100" />

      <div className="relative">
        <div className="mb-5 flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
            <Sparkles className="h-4 w-4" />
            {service.badge}
          </span>

          <Link
            href={`/services/${service.slug}`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-300 transition group-hover:bg-blue-600 group-hover:text-white"
          >
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        <h3 className="text-2xl font-black leading-tight tracking-tight text-slate-950">
          {service.title}
        </h3>

        <p className="mt-4 min-h-[72px] text-base font-semibold leading-7 text-slate-600">
          {service.shortDescription}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-blue-100 bg-blue-50/80 p-4">
            <Wallet className="mb-3 h-5 w-5 text-blue-600" />
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
              Chi phí
            </p>
            <p className="mt-1 font-black text-slate-950">
              {service.startingPrice}
            </p>
          </div>

          <div className="rounded-2xl border border-blue-100 bg-blue-50/80 p-4">
            <Clock className="mb-3 h-5 w-5 text-blue-600" />
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
              Thời gian
            </p>
            <p className="mt-1 font-black text-slate-950">
              {service.timeline}
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white px-4 py-3">
          <p className="text-sm font-black leading-6 text-blue-700">
            {service.includedFrom ||
              "Phù hợp để bắt đầu nhanh với chi phí tối ưu."}
          </p>
        </div>

        <div className="mt-6 space-y-3">
          {service.features.slice(0, 5).map((feature) => (
            <div key={feature} className="flex gap-3 text-slate-700">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
              <span className="text-sm font-bold leading-6">{feature}</span>
            </div>
          ))}
        </div>

        {service.features.length > 5 ? (
          <p className="mt-4 text-sm font-black text-blue-700">
            + {service.features.length - 5} chức năng khác trong trang chi tiết
          </p>
        ) : null}
      </div>

      <div className="mt-auto pt-7">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-4 font-black text-white transition hover:-translate-y-1 hover:bg-blue-700"
        >
          Xem chi tiết dịch vụ
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </article>
  );
}