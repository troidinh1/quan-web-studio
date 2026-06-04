import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import ServiceCard from "@/components/services/ServiceCard";
import { fallbackServices } from "@/lib/data/fallback";

export const metadata = {
  title: "Dịch vụ | Quân Web Studio",
  description:
    "Các dịch vụ thiết kế website, landing page, website khách sạn, website có admin của Quân Web Studio.",
};

export default function ServicesPage() {
  const services = fallbackServices;

  return (
    <main>
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 to-white py-20">
        <div className="container-page">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 font-black text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-600 hover:shadow-lg"
            >
              <ArrowLeft className="h-5 w-5" />
              Về trang chủ
            </Link>

            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-black text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              <Home className="h-5 w-5" />
              Quân Web Studio
            </Link>
          </div>

          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
              Dịch vụ
            </p>

            <h1 className="text-5xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
              Giải pháp website cho từng nhu cầu kinh doanh
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Từ landing page đơn giản đến website có admin, Quân Web Studio xây
              dựng giao diện theo mục tiêu chuyển đổi và hành vi khách hàng.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}