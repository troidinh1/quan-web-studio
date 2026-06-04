import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Service } from "@/types/service";

type ServiceCardProps = {
  service: Service;
};

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-[2.25rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-500/10">
      <div className="mb-6 inline-flex w-fit rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
        {service.startingPrice}
      </div>

      <h3 className="text-3xl font-black tracking-tight text-slate-950">
        {service.title}
      </h3>

      <p className="mt-4 leading-8 text-slate-600">
        {service.shortDescription}
      </p>

      <div className="mt-7 space-y-3">
        {service.features.slice(0, 5).map((feature) => (
          <div key={feature} className="flex gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            <p className="font-bold leading-6 text-slate-700">{feature}</p>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-8">
        <Link href={`/services/${service.slug}`} className="btn-primary w-full">
          Xem chi tiết dịch vụ
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </article>
  );
}