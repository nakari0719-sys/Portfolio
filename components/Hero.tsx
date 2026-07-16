import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#ebebeb] bg-white px-4 py-24 sm:px-6 sm:py-32">
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_20%_20%,rgba(0,124,240,0.18),transparent_34%),radial-gradient(circle_at_68%_14%,rgba(255,0,128,0.14),transparent_30%),radial-gradient(circle_at_80%_48%,rgba(249,203,40,0.18),transparent_32%)]" />
      <div className="container relative">
        <p className="section-label">AI-assisted web development</p>
        <h1 className="mt-4 max-w-4xl text-[clamp(48px,10vw,88px)] font-semibold leading-none tracking-[-3px]">
          Iho Portfolio
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-8 text-[#4d4d4d]">
          AIを活用しながらWebアプリ開発を学習中。
          要件定義から実装、レビュー、教材化までを自分の学習ログとして積み上げています。
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#projects" className="pill-button primary-button">
            Projectsを見る
            <ArrowRight aria-hidden="true" size={16} />
          </a>
          <a href="#about" className="pill-button secondary-button">
            学習方針を見る
          </a>
        </div>
      </div>
    </section>
  );
}
