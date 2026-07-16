const aboutItems = [
  "React / TypeScript / Next.js / Tailwind CSS を中心に学習中です。",
  "AIを活用して、要件定義・実装・レビュー・教材化まで行っています。",
];

const processItems = [
  {
    title: "要件定義",
    text: "作る目的、必要な画面、入力項目、完成条件を先に整理します。",
  },
  {
    title: "実装",
    text: "小さな機能に分け、ReactとTypeScriptで読みやすい形に組み立てます。",
  },
  {
    title: "レビュー",
    text: "AIと一緒に不具合、型、命名、UIの分かりやすさを確認します。",
  },
  {
    title: "教材化",
    text: "作った内容を手順化し、次に同じテーマを学ぶ人へ説明できる形にします。",
  },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <p className="section-label">About</p>
        <h2 className="section-title">学習過程も、成果物として見せる。</h2>
        <p className="section-lead">
          アプリを作るだけでなく、何を考え、どう改善したかまで説明できる
          ポートフォリオを育てています。
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {aboutItems.map((item) => (
            <article key={item} className="card p-6">
              <p className="text-base leading-7 text-[#4d4d4d]">{item}</p>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <p className="section-label">Process</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.8px]">
            AIを使いながら、開発の流れを一通り経験する。
          </h3>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {processItems.map((item, index) => (
              <article key={item.title} className="card p-5">
                <p className="font-mono text-xs text-[#888888]">
                  {(index + 1).toString().padStart(2, "0")}
                </p>
                <h4 className="mt-3 text-lg font-semibold tracking-[-0.4px]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-[#4d4d4d]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
