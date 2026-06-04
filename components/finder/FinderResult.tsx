"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  ExternalLink,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { site } from "@/data/home";
import type { Service } from "@/types/service";

type FinderResultProps = {
  service: Service;
  reason: string;
  projectTitle?: string;
  projectUrl?: string;
  business: string;
  goal: string;
  budget: string;
};

export default function FinderResult({
  service,
  reason,
  projectTitle,
  projectUrl,
  business,
  goal,
  budget,
}: FinderResultProps) {
  function handleZaloClick() {
    const message = `
Xin chào Quân Web Studio, tôi vừa dùng công cụ tìm gói website phù hợp.

Thông tin lựa chọn:
- Lĩnh vực: ${business}
- Mục tiêu website: ${goal}
- Ngân sách dự kiến: ${budget}

Gói được gợi ý:
- ${service.title}
- Chi phí tham khảo: ${service.startingPrice}

Tôi muốn được tư vấn thêm về gói này.
`.trim();

    navigator.clipboard?.writeText(message);
    window.open(site.zaloUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="rounded-[2.25rem] border border-blue-100 bg-white p-6 shadow-2xl shadow-blue-500/10 md:p-8">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
        <BadgeCheck className="h-4 w-4" />
        Gói phù hợp nhất
      </div>

      <h3 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">
        {service.title}
      </h3>

      <p className="mt-4 text-lg font-semibold leading-8 text-slate-600">
        {reason}
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
            Chi phí
          </p>
          <p className="mt-2 text-xl font-black text-slate-950">
            {service.startingPrice}
          </p>
        </div>

        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
            Thời gian
          </p>
          <p className="mt-2 text-xl font-black text-slate-950">
            {service.timeline}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-5">
        <div className="mb-4 flex items-center gap-2 text-blue-700">
          <Sparkles className="h-5 w-5" />
          <p className="font-black">Nên chọn vì</p>
        </div>

        <div className="space-y-3">
          {service.benefits.slice(0, 4).map((benefit) => (
            <p key={benefit} className="font-bold leading-7 text-slate-700">
              • {benefit}
            </p>
          ))}
        </div>
      </div>

      {projectTitle && projectUrl ? (
        <div className="mt-6 rounded-3xl border border-blue-100 bg-blue-50 p-5">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
            Dự án mẫu có thể tham khảo
          </p>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xl font-black text-slate-950">{projectTitle}</p>

            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-black text-blue-700"
            >
              Xem website
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      ) : null}

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleZaloClick}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-4 font-black text-white shadow-xl shadow-blue-500/20 transition hover:-translate-y-1"
        >
          <MessageCircle className="h-5 w-5" />
          Gửi nhu cầu qua Zalo
        </button>

        <Link href={`/services/${service.slug}`} className="btn-secondary">
          Xem chi tiết gói
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>

      <p className="mt-4 text-center text-xs font-semibold leading-5 text-slate-400">
        Khi bấm Zalo, nội dung tư vấn sẽ được copy sẵn. Bạn chỉ cần dán vào Zalo
        để gửi.
      </p>
    </div>
  );
}