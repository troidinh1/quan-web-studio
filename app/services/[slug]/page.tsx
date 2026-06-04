import Link from "next/link";
import { ArrowLeft, Home, Sparkles } from "lucide-react";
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
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#eaf6ff_0%,#ffffff_60%,#f5fbff_100%)] py-20">
        <div className="absolute left-[-120px] top-[-120px] h-[420px] w-[420px] rounded-full bg-sky-300/30 blur-3xl" />
        <div className="absolute right-[-120px] bottom-[-120px] h-[420px] w-[420px] rounded-full bg-blue-300/20 blur-3xl" />

        <div className="container-page relative">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-white px-5 py-3 font-black text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:text-blue-600 hover:shadow-lg"
            >
              <ArrowLeft className="h-5 w-5" />
              Về trang chủ
            </Link>

            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-black text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              <Home className="h-5 w-5" />
              Quân Web Studio
            </Link>
          </div>

          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
                // Dịch vụ
              </p>

              <h1 className="text-5xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
                Giải pháp website cho từng nhu cầu kinh doanh
              </h1>
            </div>

            <div className="rounded-[2rem] border border-blue-100 bg-white/80 p-6 shadow-xl shadow-blue-500/10 backdrop-blur">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <Sparkles className="h-6 w-6" />
              </div>
              <p className="text-lg leading-8 text-slate-700">
                Từ landing page đơn giản đến website có admin, Quân Web Studio
                xây dựng giao diện theo mục tiêu chuyển đổi và hành vi khách hàng.
              </p>
            </div>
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