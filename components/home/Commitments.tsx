import {
  CheckCircle2,
  Headphones,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { site } from "@/data/home";

const commitments = [
  {
    icon: ShieldCheck,
    title: "Thiết kế rõ mục tiêu",
    desc: "Không chỉ làm đẹp giao diện. Mỗi phần trên website đều hướng tới việc giúp khách hiểu, tin và liên hệ.",
  },
  {
    icon: Zap,
    title: "Tối ưu tốc độ & mobile",
    desc: "Giao diện được ưu tiên cho điện thoại, vì phần lớn khách sẽ xem website từ Facebook, Zalo hoặc quảng cáo.",
  },
  {
    icon: Sparkles,
    title: "Có thể dựng demo theo ngành",
    desc: "Bạn có thể gửi fanpage, ảnh, bảng giá và nhu cầu. Quân Web Studio sẽ tư vấn bố cục phù hợp trước khi triển khai.",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ sau bàn giao",
    desc: "Sau khi website online, mình vẫn hỗ trợ chỉnh sửa nhỏ, hướng dẫn sử dụng và tư vấn nâng cấp khi cần.",
  },
];

export default function Commitments() {
  return (
    <section className="section-navy section-divider relative overflow-hidden py-24 text-white">
      <div className="container-page relative">
        <div className="mb-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-black uppercase tracking-[0.32em] text-blue-200">
              // 08. Cam kết hỗ trợ
            </p>

            <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-[-0.04em] md:text-5xl">
              Làm website để dùng thật,
              <br />
              không phải chỉ để
              <br />
              <span className="text-blue-300">xem cho đẹp.</span>
            </h2>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-blue-500/10 backdrop-blur">
            <p className="text-lg leading-8 text-blue-50/85">
              Mục tiêu là giúp bạn có một website đủ chuyên nghiệp để gửi khách,
              gắn fanpage, chạy quảng cáo và phát triển thành hệ thống có admin
              khi cần.
            </p>

            <a
              href={site.zaloUrl}
              target="_blank"
              className="mt-5 inline-flex items-center gap-2 font-black text-blue-200 transition hover:gap-3 hover:text-white"
            >
              Nhắn Zalo để tư vấn hướng làm
              <CheckCircle2 className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {commitments.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-xl shadow-blue-950/10 backdrop-blur transition duration-300 hover:-translate-y-2 hover:bg-white/12"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-lg shadow-blue-500/20">
                    <Icon className="h-7 w-7" />
                  </div>

                  <span className="text-sm font-black text-white/25">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-xl font-black leading-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-blue-50/75">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}