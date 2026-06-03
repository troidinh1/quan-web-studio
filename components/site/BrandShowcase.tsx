import Image from "next/image";
import { BadgeCheck, Sparkles } from "lucide-react";
import { siteConfig, trustPoints } from "@/data/site";

export default function BrandShowcase() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.22),transparent_34rem)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(124,58,237,0.2),transparent_34rem)]" />

      <div className="container-page relative">
        <div className="mb-12 max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm font-black text-sky-200">
            <Sparkles className="h-4 w-4" />
            Nhận diện thương hiệu
          </div>

          <h2 className="text-4xl font-black leading-tight tracking-tight md:text-5xl">
            Quân Web Studio xây website giúp thương hiệu nhìn chuyên nghiệp hơn.
          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Website portfolio này là nơi khách xem năng lực, xem dự án thật,
            chọn dịch vụ phù hợp và liên hệ nhanh qua Zalo.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="grid gap-3">
            {trustPoints.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-5 py-4 backdrop-blur"
              >
                <BadgeCheck className="h-5 w-5 shrink-0 text-sky-300" />
                <p className="font-bold text-slate-100">{item}</p>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06] p-3 shadow-2xl shadow-sky-500/10">
            <div className="relative aspect-[1600/640] overflow-hidden rounded-[1.5rem] bg-slate-900">
              <Image
                src={siteConfig.cover}
                alt="Ảnh bìa Quân Web Studio"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}