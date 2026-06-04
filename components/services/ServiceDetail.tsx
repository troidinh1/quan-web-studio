import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  MessageCircle,
  Sparkles,
  Target,
  Users,
  Wallet,
} from "lucide-react";
import type { Service } from "@/types/service";
import { fallbackProjects } from "@/lib/data/fallback";
import { site } from "@/data/home";

function getRelatedProjects(serviceSlug: string) {
  if (serviceSlug.includes("khach-san") || serviceSlug.includes("homestay")) {
    return fallbackProjects.filter((project) =>
      project.slug.includes("moc-nhien")
    );
  }

  if (serviceSlug.includes("landing") || serviceSlug.includes("tieu-chuan")) {
    return fallbackProjects;
  }

  if (serviceSlug.includes("admin")) {
    return fallbackProjects;
  }

  return fallbackProjects.slice(0, 2);
}

export default function ServiceDetail({ service }: { service: Service }) {
  const relatedProjects = getRelatedProjects(service.slug);

  return (
    <main>
      <section className="section-sky section-divider relative overflow-hidden py-16 md:py-20">
        <div className="container-page relative">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-3 font-black text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-blue-600"
            >
              <ArrowLeft className="h-5 w-5" />
              Tất cả dịch vụ
            </Link>

            <a
              href={site.zaloUrl}
              target="_blank"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-black text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              <MessageCircle className="h-5 w-5" />
              Nhắn Zalo tư vấn
            </a>
          </div>

          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
                <Sparkles className="h-4 w-4" />
                {service.badge}
              </div>

              <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-[-0.04em] text-slate-950 md:text-6xl">
                {service.title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
                {service.description}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <InfoBox
                  icon="price"
                  label="Chi phí tham khảo"
                  value={service.startingPrice}
                />
                <InfoBox
                  icon="time"
                  label="Thời gian triển khai"
                  value={service.timeline}
                />
              </div>

              {service.includedFrom ? (
                <div className="mt-6 rounded-[1.5rem] border border-blue-100 bg-white p-5 shadow-sm">
                  <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-600">
                    Nâng cấp từ gói trước
                  </p>
                  <p className="mt-2 text-lg font-black text-slate-950">
                    {service.includedFrom}
                  </p>
                </div>
              ) : null}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={site.zaloUrl} target="_blank" className="btn-primary">
                  Tư vấn gói này
                  <ArrowRight className="h-5 w-5" />
                </a>

                <Link href="/projects" className="btn-secondary">
                  Xem dự án mẫu
                  <ExternalLink className="h-5 w-5" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[2.4rem] border border-blue-100 bg-white p-4 shadow-2xl shadow-blue-500/10">
                <div className="mb-4 flex items-center justify-between rounded-[1.4rem] bg-slate-50 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>

                  <span className="rounded-full bg-white px-4 py-1.5 text-xs font-black text-slate-500 shadow-sm">
                    service preview
                  </span>
                </div>

                <div className="relative aspect-[16/11] overflow-hidden rounded-[1.6rem] bg-slate-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="absolute -bottom-6 left-8 hidden rounded-2xl bg-white px-5 py-4 shadow-2xl shadow-blue-500/10 md:block">
                <div className="flex items-center gap-3">
                  <BadgeCheck className="h-6 w-6 text-blue-600" />
                  <p className="font-black text-slate-950">
                    Tư vấn theo nhu cầu thật
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-clean section-divider py-20">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] border border-blue-100 bg-blue-50 p-7">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <Users className="h-7 w-7" />
              </div>

              <h2 className="text-3xl font-black text-slate-950">
                Gói này phù hợp với ai?
              </h2>

              <div className="mt-6 space-y-4">
                {service.suitableFor.map((item) => (
                  <div key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                    <p className="font-bold leading-7 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-white">
                <Target className="h-7 w-7" />
              </div>

              <h2 className="text-3xl font-black text-slate-950">
                Lợi ích khi triển khai
              </h2>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {service.benefits.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <CheckCircle2 className="mb-3 h-5 w-5 text-blue-600" />
                    <p className="text-sm font-bold leading-6 text-slate-700">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-solutions section-divider py-20">
        <div className="container-page">
          <div className="mb-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-blue-600">
                Bao gồm những gì
              </p>
              <h2 className="text-4xl font-black leading-tight tracking-[-0.04em] text-slate-950 md:text-5xl">
                Chức năng chính trong gói này
              </h2>
            </div>

            <p className="text-lg leading-8 text-slate-600">
              Nội dung có thể điều chỉnh theo từng ngành: shop bán hàng, khách
              sạn, homestay, spa, cafe hoặc dịch vụ địa phương.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feature, index) => (
              <div
                key={feature}
                className="rounded-[1.6rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/10"
              >
                <div className="mb-4 flex items-center justify-between">
                  <CheckCircle2 className="h-6 w-6 text-blue-600" />
                  <span className="text-sm font-black text-slate-300">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="font-black leading-7 text-slate-800">{feature}</p>
              </div>
            ))}
          </div>

          {service.upgrades.length > 0 ? (
            <div className="mt-8 rounded-[2rem] border border-blue-100 bg-white p-7 shadow-xl shadow-blue-500/10">
              <p className="text-sm font-black uppercase tracking-[0.24em] text-blue-600">
                Điểm nâng cấp
              </p>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {service.upgrades.map((item) => (
                  <div key={item} className="flex gap-3">
                    <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                    <p className="font-bold leading-7 text-slate-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section-process section-divider py-20">
        <div className="container-page">
          <div className="mb-10 max-w-3xl">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-blue-600">
              Quy trình triển khai
            </p>
            <h2 className="text-4xl font-black leading-tight tracking-[-0.04em] text-slate-950 md:text-5xl">
              Làm rõ từng bước trước khi triển khai
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {service.process.map((item, index) => (
              <div
                key={item}
                className="rounded-[1.6rem] border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="mb-4 text-3xl font-black text-blue-600">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="font-bold leading-7 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 ? (
        <section className="section-portfolio section-divider py-20">
          <div className="container-page">
            <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-blue-600">
                  Dự án liên quan
                </p>
                <h2 className="text-4xl font-black leading-tight tracking-[-0.04em] text-slate-950 md:text-5xl">
                  Mẫu giao diện có thể tham khảo
                </h2>
              </div>

              <Link href="/projects" className="btn-secondary">
                Xem tất cả dự án
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <article
                  key={project.slug}
                  className="overflow-hidden rounded-[2rem] border border-blue-100 bg-white shadow-sm"
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="p-6">
                    <p className="mb-3 text-sm font-black text-blue-600">
                      {project.category}
                    </p>
                    <h3 className="text-2xl font-black text-slate-950">
                      {project.title}
                    </h3>
                    <p className="mt-3 leading-7 text-slate-600">
                      {project.shortDescription}
                    </p>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-black text-white transition hover:bg-blue-700"
                      >
                        Xem case study
                        <ArrowRight className="h-4 w-4" />
                      </Link>

                      <a
                        href={project.demoUrl}
                        target="_blank"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 font-black text-slate-950 transition hover:text-blue-600"
                      >
                        Xem website
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section-final-cta py-20 text-white">
        <div className="container-page">
          <div className="rounded-[2.5rem] border border-white/10 bg-white/10 p-8 shadow-2xl shadow-blue-950/20 backdrop-blur md:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-center">
              <div>
                <p className="mb-4 text-sm font-black uppercase tracking-[0.28em] text-blue-200">
                  Cần tư vấn gói này?
                </p>
                <h2 className="text-4xl font-black leading-tight md:text-5xl">
                  Gửi nhu cầu, mình tư vấn hướng làm phù hợp.
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-50/80">
                  Chỉ cần gửi fanpage, lĩnh vực kinh doanh, hình ảnh, bảng giá
                  và nhu cầu chính. Mình sẽ tư vấn bố cục và gói triển khai phù
                  hợp.
                </p>
              </div>

              <a
                href={site.zaloUrl}
                target="_blank"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-black text-blue-700 shadow-xl transition hover:-translate-y-1 hover:bg-blue-50"
              >
                <MessageCircle className="h-5 w-5" />
                Nhắn Zalo tư vấn
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoBox({
  icon,
  label,
  value,
}: {
  icon: "price" | "time";
  label: string;
  value: string;
}) {
  const Icon = icon === "price" ? Wallet : Clock;

  return (
    <div className="rounded-[1.5rem] border border-blue-100 bg-white p-5 shadow-sm">
      <Icon className="mb-4 h-6 w-6 text-blue-600" />
      <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
        {label}
      </p>
      <p className="mt-2 text-xl font-black text-slate-950">{value}</p>
    </div>
  );
}