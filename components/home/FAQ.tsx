import { faqs } from "@/data/home";
import SectionIntro from "./SectionIntro";

export default function FAQ() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-24">
      <div className="container-page">
        <SectionIntro
          eyebrow="FAQ"
          title="Những câu hỏi khách thường quan tâm trước khi làm website."
          desc="Trả lời rõ từ đầu giúp khách dễ tin hơn, giảm thời gian tư vấn và tăng tỷ lệ chốt."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {faqs.map((item) => (
            <article
              key={item.q}
              className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm"
            >
              <h3 className="text-xl font-black text-slate-950">{item.q}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}