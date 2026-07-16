"use client";

import { useMemo, useState } from "react";

type AppDemoProps = {
  slug: string;
};

type TodoItem = {
  id: number;
  text: string;
  done: boolean;
};

type BudgetItem = {
  id: number;
  category: string;
  amount: number;
};

type MemoItem = {
  id: number;
  title: string;
  body: string;
};

export function AppDemo({ slug }: AppDemoProps) {
  if (slug === "omikuji") return <OmikujiDemo />;
  if (slug === "bmi") return <BmiDemo />;
  if (slug === "calculator") return <CalculatorDemo />;
  if (slug === "todo") return <TodoDemo />;
  if (slug === "budget") return <BudgetDemo />;
  if (slug === "memo") return <MemoDemo />;

  return null;
}

function DemoShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card mx-auto max-w-2xl overflow-hidden">
      <div className="border-b border-[#ebebeb] bg-white p-4">
        <div className="mb-4 flex gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff4d4d]" />
          <span className="size-2.5 rounded-full bg-[#f9cb28]" />
          <span className="size-2.5 rounded-full bg-[#50e3c2]" />
        </div>
        <h2 className="text-xl font-semibold tracking-[-0.6px]">{title}</h2>
      </div>
      <div className="space-y-5 p-6">{children}</div>
    </div>
  );
}

function OmikujiDemo() {
  const results = ["大吉", "中吉", "小吉", "吉", "末吉"];
  const [result, setResult] = useState("まだ引いていません");

  return (
    <DemoShell title="今日の運勢">
      <div className="rounded-md bg-[#f5f5f5] p-8 text-center text-4xl font-semibold tracking-[-1px]">
        {result}
      </div>
      <button
        type="button"
        className="pill-button primary-button w-full"
        onClick={() => setResult(results[Math.floor(Math.random() * results.length)])}
      >
        おみくじを引く
      </button>
    </DemoShell>
  );
}

function BmiDemo() {
  const [height, setHeight] = useState("160");
  const [weight, setWeight] = useState("55");
  const bmi = useMemo(() => {
    const heightMeter = Number(height) / 100;
    const weightNumber = Number(weight);
    if (!heightMeter || !weightNumber) return null;
    return weightNumber / (heightMeter * heightMeter);
  }, [height, weight]);

  const label = bmi === null ? "入力してください" : bmi < 18.5 ? "低体重" : bmi < 25 ? "普通体重" : "肥満";

  return (
    <DemoShell title="BMI計算">
      <div className="grid gap-4 sm:grid-cols-2">
        <NumberInput label="身長 cm" value={height} onChange={setHeight} />
        <NumberInput label="体重 kg" value={weight} onChange={setWeight} />
      </div>
      <ResultBox title={bmi === null ? "--" : bmi.toFixed(1)} text={label} />
    </DemoShell>
  );
}

function CalculatorDemo() {
  const [first, setFirst] = useState("12");
  const [second, setSecond] = useState("8");
  const [operator, setOperator] = useState("+");
  const result = useMemo(() => {
    const a = Number(first);
    const b = Number(second);
    if (operator === "+") return a + b;
    if (operator === "-") return a - b;
    if (operator === "*") return a * b;
    return b === 0 ? "割れません" : a / b;
  }, [first, second, operator]);

  return (
    <DemoShell title="電卓">
      <div className="grid gap-3 sm:grid-cols-[1fr_96px_1fr]">
        <NumberInput label="数値A" value={first} onChange={setFirst} />
        <label className="block">
          <span className="text-sm text-[#4d4d4d]">演算子</span>
          <select
            value={operator}
            onChange={(event) => setOperator(event.target.value)}
            className="mt-2 h-11 w-full rounded-md border border-[#ebebeb] bg-white px-3 text-sm"
          >
            <option>+</option>
            <option>-</option>
            <option>*</option>
            <option>/</option>
          </select>
        </label>
        <NumberInput label="数値B" value={second} onChange={setSecond} />
      </div>
      <ResultBox title={String(result)} text="計算結果" />
    </DemoShell>
  );
}

function TodoDemo() {
  const [text, setText] = useState("");
  const [items, setItems] = useState<TodoItem[]>([
    { id: 1, text: "要件を整理する", done: true },
    { id: 2, text: "コンポーネントに分ける", done: false },
  ]);

  function addItem() {
    if (!text.trim()) return;
    setItems([...items, { id: Date.now(), text, done: false }]);
    setText("");
  }

  return (
    <DemoShell title="ToDo">
      <div className="flex gap-2">
        <input value={text} onChange={(event) => setText(event.target.value)} className="h-11 flex-1 rounded-md border border-[#ebebeb] px-3 text-sm" placeholder="タスクを入力" />
        <button type="button" className="pill-button primary-button" onClick={addItem}>追加</button>
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <button key={item.id} type="button" onClick={() => setItems(items.map((next) => next.id === item.id ? { ...next, done: !next.done } : next))} className="flex w-full justify-between rounded-md bg-[#f5f5f5] px-4 py-3 text-left text-sm">
            <span className={item.done ? "text-[#888888] line-through" : ""}>{item.text}</span>
            <span>{item.done ? "完了" : "未完了"}</span>
          </button>
        ))}
      </div>
    </DemoShell>
  );
}

function BudgetDemo() {
  const [category, setCategory] = useState("食費");
  const [amount, setAmount] = useState("1200");
  const [items, setItems] = useState<BudgetItem[]>([{ id: 1, category: "交通費", amount: 600 }]);
  const total = items.reduce((sum, item) => sum + item.amount, 0);

  function addItem() {
    const amountNumber = Number(amount);
    if (!category.trim() || !amountNumber) return;
    setItems([...items, { id: Date.now(), category, amount: amountNumber }]);
  }

  return (
    <DemoShell title="家計簿">
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <TextInput label="カテゴリ" value={category} onChange={setCategory} />
        <NumberInput label="金額" value={amount} onChange={setAmount} />
        <button type="button" className="pill-button primary-button self-end" onClick={addItem}>追加</button>
      </div>
      <ResultBox title={`¥${total.toLocaleString()}`} text="合計支出" />
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between rounded-md bg-[#f5f5f5] px-4 py-3 text-sm">
            <span>{item.category}</span>
            <span>¥{item.amount.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </DemoShell>
  );
}

function MemoDemo() {
  const [title, setTitle] = useState("学習メモ");
  const [body, setBody] = useState("今日学んだことを短く残す。");
  const [memos, setMemos] = useState<MemoItem[]>([]);

  return (
    <DemoShell title="メモ">
      <TextInput label="タイトル" value={title} onChange={setTitle} />
      <label className="block">
        <span className="text-sm text-[#4d4d4d]">本文</span>
        <textarea value={body} onChange={(event) => setBody(event.target.value)} className="mt-2 w-full rounded-md border border-[#ebebeb] px-3 py-3 text-sm" rows={4} />
      </label>
      <button type="button" className="pill-button primary-button w-full" onClick={() => setMemos([...memos, { id: Date.now(), title, body }])}>保存</button>
      <div className="space-y-2">
        {memos.map((memo) => (
          <article key={memo.id} className="rounded-md bg-[#f5f5f5] p-4">
            <h3 className="font-medium">{memo.title}</h3>
            <p className="mt-1 text-sm text-[#4d4d4d]">{memo.body}</p>
          </article>
        ))}
      </div>
    </DemoShell>
  );
}

function NumberInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm text-[#4d4d4d]">{label}</span>
      <input type="number" value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 h-11 w-full rounded-md border border-[#ebebeb] px-3 text-sm" />
    </label>
  );
}

function TextInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm text-[#4d4d4d]">{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 h-11 w-full rounded-md border border-[#ebebeb] px-3 text-sm" />
    </label>
  );
}

function ResultBox({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-md bg-[#171717] p-6 text-white">
      <p className="text-3xl font-semibold tracking-[-1px]">{title}</p>
      <p className="mt-2 text-sm text-white/70">{text}</p>
    </div>
  );
}
