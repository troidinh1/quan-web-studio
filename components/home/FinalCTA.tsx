"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { site } from "@/data/home";

export default function FinalCTA() {
  const [isSent, setIsSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") || "");
    const phone = String(formData.get("phone") || "");
    const business = String(formData.get("business") || "");
    const need = String(formData.get("need") || "");
    const budget = String(formData.get("budget") || "");
    const note = String(formData.get("note") || "");

    const message = `
Xin chào Quân Web Studio, tôi muốn tư vấn làm website.

Thông tin khách hàng:
- Tên: ${name}
- Số điện thoại/Zalo: ${phone}
- Lĩnh vực kinh doanh: ${business}
- Nhu cầu website: ${need}
- Ngân sách dự kiến: ${budget}
- Ghi chú thêm: ${note}

Tôi muốn được tư vấn gói website phù hợp.
`.trim();

    navigator.clipboard?.writeText(message);
    setIsSent(true);

    window.open(site.zaloUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      className="section-final-cta relative overflow-hidden py-24 text-white"
    >
      <div className="container-page relative">
        <div className="overflow-hidden rounded-[2.8rem] border border-white/10 bg-white/10 p-6 shadow-2xl shadow-blue-950/20 backdrop-blur md:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-black text-blue-100">
                <Sparkles className="h-4 w-4" />
                Tư vấn theo nhu cầu thật
              </div>

              <h2 className="max-w-4xl text-4xl font-black leading-tight tracking-[-0.04em] md:text-6xl">
                Nhập thông tin,
                <br />
                mình tư vấn hướng làm
                <br />
                <span className="text-blue-300">website phù hợp.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50/82">
                Khách chỉ cần để lại lĩnh vực, nhu cầu và số Zalo. Quân Web
                Studio sẽ tư vấn bố cục, gói dịch vụ và hướng triển khai phù hợp
                với mô hình kinh doanh.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {["Tư vấn gói phù hợp", "Gợi ý bố cục", "Báo giá rõ ràng"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/10 p-4"
                    >
                      <CheckCircle2 className="mb-3 h-5 w-5 text-blue-200" />
                      <p className="text-sm font-black text-white">{item}</p>
                    </div>
                  )
                )}
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={site.zaloUrl}
                  target="_blank"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-black text-blue-700 shadow-xl shadow-blue-950/20 transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  <MessageCircle className="h-5 w-5" />
                  Nhắn Zalo trực tiếp
                </a>

                <a
                  href={`tel:${site.phone.replaceAll(".", "")}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-7 py-4 font-black text-white transition hover:-translate-y-1 hover:bg-white/15"
                >
                  Gọi: {site.phone}
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="rounded-[2.25rem] border border-white/10 bg-white p-5 text-slate-950 shadow-2xl shadow-blue-950/10 md:p-7">
              <div className="mb-6">
                <p className="text-sm font-black uppercase tracking-[0.24em] text-blue-600">
                  Form tư vấn nhanh
                </p>

                <h3 className="mt-3 text-2xl font-black text-slate-950">
                  Khách cần website kiểu nào?
                </h3>

                <p className="mt-2 text-sm font-semibold leading-6 text-slate-500">
                  Điền thông tin bên dưới để mình tư vấn gói phù hợp.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input name="name" label="Tên của bạn" placeholder="Ví dụ: Anh Nam" required />
                  <Input name="phone" label="Số Zalo" placeholder="0768..." required />
                </div>

                <Input
                  name="business"
                  label="Lĩnh vực kinh doanh"
                  placeholder="Shop, khách sạn, homestay, spa..."
                  required
                />

                <div>
                  <label className="mb-2 block text-sm font-black text-slate-700">
                    Nhu cầu website
                  </label>
                  <select
                    name="need"
                    required
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 font-bold text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Chọn nhu cầu
                    </option>
                    <option value="Landing page cơ bản">
                      Landing page cơ bản
                    </option>
                    <option value="Website bán hàng">Website bán hàng</option>
                    <option value="Website khách sạn / homestay">
                      Website khách sạn / homestay
                    </option>
                    <option value="Website có admin">Website có admin</option>
                    <option value="Chưa biết, cần tư vấn">
                      Chưa biết, cần tư vấn
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-black text-slate-700">
                    Ngân sách dự kiến
                  </label>
                  <select
                    name="budget"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 font-bold text-slate-700 outline-none transition focus:border-blue-500 focus:bg-white"
                    defaultValue=""
                  >
                    <option value="">Chưa rõ ngân sách</option>
                    <option value="Khoảng 1.500.000đ">Khoảng 1.500.000đ</option>
                    <option value="Khoảng 3.000.000đ">Khoảng 3.000.000đ</option>
                    <option value="Từ 5.000.000đ trở lên">
                      Từ 5.000.000đ trở lên
                    </option>
                    <option value="Cần báo giá theo chức năng">
                      Cần báo giá theo chức năng
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-black text-slate-700">
                    Ghi chú thêm
                  </label>
                  <textarea
                    name="note"
                    rows={4}
                    placeholder="Ví dụ: Tôi có fanpage, muốn làm website có bảng giá, Zalo, Google Map..."
                    className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 font-bold leading-7 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
                  />
                </div>

                {isSent ? (
                  <div className="rounded-2xl bg-emerald-50 p-4 text-sm font-bold leading-6 text-emerald-700">
                    Nội dung tư vấn đã được copy. Bạn chỉ cần dán vào Zalo để
                    gửi cho Quân Web Studio.
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-4 font-black text-white shadow-xl shadow-blue-500/20 transition hover:-translate-y-1"
                >
                  Gửi nhu cầu tư vấn
                  <ArrowRight className="h-5 w-5" />
                </button>

                <p className="text-center text-xs font-semibold leading-5 text-slate-400">
                  Form này giúp tạo sẵn nội dung gửi Zalo. Giai đoạn sau có thể
                  nâng cấp lưu lead vào admin.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Input({
  name,
  label,
  placeholder,
  required = false,
}: {
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-700">
        {label}
      </label>

      <input
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 font-bold text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white"
      />
    </div>
  );
}