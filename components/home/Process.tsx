import {
  ArrowRight,
  ClipboardCheck,
  FileSignature,
  Handshake,
  LayoutTemplate,
  Rocket,
} from "lucide-react";
import { process } from "@/data/home";

const processIcons = [
  ClipboardCheck,
  LayoutTemplate,
  Handshake,
  Rocket,
  FileSignature,
];

const desktopPositions = [
  { left: 9, top: 170 },
  { left: 30, top: 55 },
  { left: 50, top: 130 },
  { left: 70, top: 210 },
  { left: 91, top: 85 },
];

export default function Process() {
  const steps = process.slice(0, 5);

  return (
    <section
      id="process"
      className="section-process section-divider relative scroll-mt-24 overflow-hidden py-24"
    >
      <div className="absolute left-[-180px] top-20 h-[460px] w-[460px] rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute right-[-180px] bottom-20 h-[460px] w-[460px] rounded-full bg-sky-200/30 blur-3xl" />

      <div className="container-page relative">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-600">
            // 06. Quy trình làm việc
          </p>

          <h2 className="text-4xl font-black leading-tight tracking-[-0.04em] text-slate-950 md:text-6xl">
            Quy trình triển khai website
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Từ tư vấn nhu cầu, chốt báo giá, ký hợp đồng đến bàn giao website
            online và hướng dẫn sử dụng rõ ràng.
          </p>
        </div>

        <div className="hidden lg:block">
          <div className="relative mx-auto h-[500px] max-w-[1180px]">
            <svg
              className="pointer-events-none absolute left-0 top-0 z-0 h-full w-full overflow-visible"
              viewBox="0 0 1200 500"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M108 254 C205 188 265 150 360 139 C455 128 495 225 600 215 C705 205 733 296 840 294 C947 292 995 162 1092 169"
                stroke="#DBEAFE"
                strokeWidth="10"
                strokeLinecap="round"
                opacity="0.9"
              />

              <path
                d="M108 254 C205 188 265 150 360 139 C455 128 495 225 600 215 C705 205 733 296 840 294 C947 292 995 162 1092 169"
                stroke="#2563EB"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.8"
                className="qws-process-line qws-process-line-glow"
              />
            </svg>

            {steps.map((item, index) => {
              const Icon = processIcons[index] || ClipboardCheck;
              const isActive = index === 0;
              const position = desktopPositions[index];

              return (
                <article
                  key={item.step}
                  className="group absolute z-10 flex w-[230px] -translate-x-1/2 flex-col items-center text-center"
                  style={{
                    left: `${position.left}%`,
                    top: `${position.top}px`,
                  }}
                >
                  <div className="-mb-1 text-5xl font-black text-blue-500">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div
                    className={`relative flex h-[168px] w-[168px] items-center justify-center rounded-full border shadow-2xl transition duration-300 group-hover:-translate-y-2 ${
                      isActive
                        ? "border-blue-700 bg-blue-800 text-white shadow-blue-500/25"
                        : "border-blue-100 bg-white text-blue-600 shadow-blue-500/15"
                    }`}
                  >
                    <div
                      className={`absolute inset-3 rounded-full border ${
                        isActive ? "border-white/15" : "border-blue-50"
                      }`}
                    />

                    <div className="relative flex flex-col items-center px-5">
                      <Icon className="mb-4 h-11 w-11" />

                      <h3
                        className={`text-base font-black leading-tight ${
                          isActive ? "text-white" : "text-slate-950"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 lg:hidden">
          {process.map((item, index) => {
            const Icon = processIcons[index] || ClipboardCheck;

            return (
              <article
                key={item.step}
                className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-500/20">
                    <Icon className="h-8 w-8" />
                  </div>

                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-600">
                      Giai đoạn {index + 1}
                    </p>

                    <h3 className="mt-2 text-2xl font-black text-slate-950">
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 rounded-[2.25rem] border border-blue-100 bg-white/90 p-7 shadow-xl shadow-blue-500/10 backdrop-blur md:p-9">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.24em] text-blue-600">
                Bàn giao rõ ràng
              </p>

              <h3 className="mt-3 text-3xl font-black leading-tight text-slate-950">
                Khách biết dự án đang ở bước nào.
              </h3>
            </div>

            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <p className="max-w-2xl leading-7 text-slate-600">
                Quy trình làm việc được thống nhất ngay từ đầu: phạm vi triển
                khai, chi phí, thời gian, nội dung bàn giao và cách hỗ trợ sau
                khi website online.
              </p>

              <a href="#contact" className="btn-primary shrink-0">
                Gửi nhu cầu
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}