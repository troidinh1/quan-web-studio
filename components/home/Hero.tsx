import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { projects, site } from "@/data/home";

const trustItems = [
  "Giao diện sáng, dễ nhìn",
  "Tối ưu mobile",
  "Có Zalo / Form",
  "Có thể thêm admin",
];

export default function Hero() {
  const firstProject = projects[0];
  const secondProject = projects[1];

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden border-b border-blue-100 bg-[linear-gradient(135deg,#e2f5ff_0%,#f6fbff_45%,#ffffff_100%)]"
    >
      <div className="absolute left-[-180px] top-[-160px] h-[620px] w-[620px] rounded-full bg-sky-300/40 blur-3xl" />
      <div className="absolute right-[-180px] top-[100px] h-[560px] w-[560px] rounded-full bg-blue-300/25 blur-3xl" />
      <div className="absolute bottom-[-360px] left-[4%] h-[850px] w-[850px] rounded-full border border-blue-100/80" />

      <div className="container-page relative grid min-h-[calc(100vh-80px)] items-center gap-14 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <div className="relative z-10">
          <p className="mb-5 text-sm font-black uppercase tracking-[0.24em] text-blue-700">
            // Quân Web Studio
          </p>

          <h1 className="max-w-3xl text-[2.8rem] font-black leading-[1.04] tracking-[-0.045em] text-slate-950 md:text-[4.4rem] xl:text-[4.9rem]">
            Website đẹp,
            <br />
            rõ thông tin,
            <br />
            <span className="text-blue-600">dễ chốt khách.</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-700">
            Thiết kế website / landing page cho shop, khách sạn, homestay, cafe
            và dịch vụ địa phương. Tập trung vào giao diện đẹp, CTA rõ và khách
            dễ liên hệ.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href={site.zaloUrl} target="_blank" className="btn-primary">
              Đăng ký tư vấn
              <ArrowRight className="h-5 w-5" />
            </a>

            <Link href="/projects" className="btn-secondary">
              Xem dự án đã làm
              <ExternalLink className="h-5 w-5" />
            </Link>
          </div>

          <div className="mt-9 grid max-w-xl gap-3 sm:grid-cols-2">
            {trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white/80 px-4 py-4 shadow-sm backdrop-blur"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <p className="text-sm font-black text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <div className="absolute -left-5 top-10 z-10 hidden rounded-3xl border border-blue-100 bg-white/95 p-4 shadow-2xl shadow-blue-500/10 backdrop-blur md:block">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <BadgeCheck className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-black text-slate-950">Demo thật</p>
                <p className="text-xs font-bold text-slate-500">
                  Có thể gửi khách xem ngay
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -right-4 -top-5 hidden rounded-full bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-xl shadow-blue-500/20 md:block">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Portfolio thật
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2.2rem] border-[3px] border-blue-600 bg-white p-4 shadow-2xl shadow-blue-500/20">
            <div className="mb-4 flex items-center justify-between rounded-[1.4rem] bg-white px-4 py-3 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <span className="rounded-full bg-blue-50 px-4 py-1.5 text-xs font-black text-blue-700">
                quanweb.studio
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <ProjectPreview
                title={firstProject?.title || "Website bán hàng"}
                image={
                  firstProject?.image || "/images/projects/long-gs-rong-nho.png"
                }
                href={firstProject?.demoUrl || "#"}
              />

              <ProjectPreview
                title={secondProject?.title || "Website khách sạn"}
                image={
                  secondProject?.image || "/images/projects/moc-nhien-hotel.png"
                }
                href={secondProject?.demoUrl || "#"}
              />
            </div>
          </div>

          <div className="absolute -bottom-8 right-8 hidden rounded-3xl bg-white p-5 shadow-2xl shadow-blue-500/10 md:block">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-500">
                  Tư vấn nhanh
                </p>
                <p className="text-2xl font-black text-slate-950">
                  {site.phone}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectPreview({
  title,
  image,
  href,
}: {
  title: string;
  image: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group overflow-hidden rounded-[1.3rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] bg-white">
        <Image
          src={image}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 30vw"
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex items-center justify-between gap-3 p-4">
        <p className="font-black leading-tight text-slate-950">{title}</p>
        <ArrowRight className="h-5 w-5 shrink-0 text-blue-600" />
      </div>
    </a>
  );
}