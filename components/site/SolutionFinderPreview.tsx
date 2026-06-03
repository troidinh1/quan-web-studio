import { ArrowRight, MousePointerClick, Sparkles } from "lucide-react";

const steps = [
  "Bạn kinh doanh lĩnh vực gì?",
  "Mục tiêu chính của website là gì?",
  "Bạn cần Zalo, Google Map, form hay admin?",
  "Gợi ý gói phù hợp và gửi thông tin liên hệ",
];

export default function SolutionFinderPreview() {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50 py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-blue-100 bg-slate-950 p-8 shadow-2xl shadow-blue-500/10 md:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.32),transparent_30rem)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(124,58,237,0.3),transparent_34rem)]" />

          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-black text-blue-100">
                <Sparkles className="h-4 w-4" />
                Tư vấn chọn gói
              </div>

              <h2 className="max-w-xl text-4xl font-black leading-tight tracking-tight text-white md:text-5xl">
                Khách chưa biết cần website kiểu nào?
              </h2>

              <p className="mt-5 max-w-xl text-lg leading-8 text-blue-50/90">
                Website sẽ có phần tư vấn nhanh: khách chọn lĩnh vực, mục tiêu
                và chức năng cần có. Từ đó bạn dễ tư vấn đúng gói, đúng ngân sách
                và đúng nhu cầu.
              </p>

              <a href="#contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 font-black text-blue-700 transition hover:-translate-y-1 hover:bg-blue-50">
                Dùng thử bản tư vấn
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>

            <div className="grid gap-4">
              {steps.map((text, index) => (
                <div
                  key={text}
                  className="group rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur transition hover:-translate-y-1 hover:bg-white/15"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-lg">
                      {index === 0 ? (
                        <MousePointerClick className="h-5 w-5" />
                      ) : (
                        <span className="text-sm font-black">0{index + 1}</span>
                      )}
                    </div>

                    <div>
                      <p className="text-sm font-black text-blue-100">
                        Bước {index + 1}
                      </p>
                      <p className="mt-1 text-lg font-black text-white">
                        {text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}