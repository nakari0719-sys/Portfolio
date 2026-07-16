export type Project = {
  id: number;
  slug: string;
  name: string;
  category: "基礎" | "フォーム" | "CRUD" | "管理";
  summary: string;
  technologies: string[];
  learned: string;
  previewItems: string[];
  purpose: string;
  features: string[];
  ideas: string[];
  challenges: string[];
  improvements: string[];
  githubUrl: string;
  demoUrl: string;
  lessonUrl: string;
};

export const projects: Project[] = [
  {
    id: 1,
    slug: "omikuji",
    name: "おみくじアプリ",
    category: "基礎",
    summary: "ボタンを押すとランダムに運勢を表示する、JavaScriptの基礎を確認するアプリです。",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    learned: "配列、乱数、状態管理、ユーザー操作に応じた表示切り替えを学びました。",
    previewItems: ["今日の運勢", "大吉", "もう一度引く"],
    purpose: "Reactの状態管理と、ユーザー操作に応じて画面が変わる流れを理解するために作成しました。",
    features: ["ボタン操作で運勢を表示", "ランダムに結果を切り替え", "結果に合わせたメッセージ表示"],
    ideas: ["結果データを配列で管理", "表示ロジックをシンプルに保つ", "初学者でも追いやすいコンポーネント構成"],
    challenges: ["乱数で配列の要素を取り出す処理", "クリック後に画面を更新する状態管理", "同じ結果が続いたときの見え方"],
    improvements: ["結果ごとの色やアニメーションを追加", "運勢履歴を表示", "シェア機能を追加"],
    githubUrl: "#",
    demoUrl: "/apps/omikuji",
    lessonUrl: "#",
  },
  {
    id: 2,
    slug: "bmi",
    name: "BMI計算アプリ",
    category: "フォーム",
    summary: "身長と体重を入力してBMIを計算し、判定結果を表示するアプリです。",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    learned: "フォーム入力、数値変換、条件分岐、バリデーションの考え方を学びました。",
    previewItems: ["身長", "体重", "BMI 22.0"],
    purpose: "フォーム入力、数値計算、判定表示を組み合わせた小さな実用アプリとして作成しました。",
    features: ["身長と体重の入力", "BMIの自動計算", "計算結果に応じた判定表示"],
    ideas: ["入力値を文字列から数値へ変換", "計算式を読みやすく分離", "未入力時の表示を分かりやすく整理"],
    challenges: ["入力値の型変換", "0や空欄への対応", "判定条件の境界値を正しく扱うこと"],
    improvements: ["入力エラー表示を追加", "理想体重の計算を追加", "計算履歴を保存"],
    githubUrl: "#",
    demoUrl: "/apps/bmi",
    lessonUrl: "#",
  },
  {
    id: 3,
    slug: "calculator",
    name: "電卓アプリ",
    category: "基礎",
    summary: "四則演算を行える、UIとロジックの分離を意識した電卓アプリです。",
    technologies: ["React", "TypeScript"],
    learned: "イベント処理、計算ロジック、コンポーネント分割の基本を学びました。",
    previewItems: ["12 + 8", "=", "20"],
    purpose: "ボタンUIと計算ロジックを分けて考える練習として作成しました。",
    features: ["数字入力", "四則演算", "計算結果の表示"],
    ideas: ["ボタンの表示と処理を配列で管理", "計算処理を分かりやすい関数に分ける", "画面表示の状態を整理"],
    challenges: ["連続入力時の処理", "演算子を押した後の状態管理", "計算結果を次の入力につなげる処理"],
    improvements: ["小数点計算に対応", "キーボード入力に対応", "計算履歴を追加"],
    githubUrl: "#",
    demoUrl: "/apps/calculator",
    lessonUrl: "#",
  },
  {
    id: 4,
    slug: "todo",
    name: "ToDoアプリ",
    category: "CRUD",
    summary: "タスクの追加、完了、削除ができる学習用のタスク管理アプリです。",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    learned: "配列データの更新、状態管理、一覧表示、UIの状態変化を学びました。",
    previewItems: ["追加", "完了", "削除"],
    purpose: "CRUDの基本と、配列データを画面上で更新する流れを学ぶために作成しました。",
    features: ["タスク追加", "完了状態の切り替え", "タスク削除"],
    ideas: ["タスクをオブジェクト配列で管理", "完了済みの見た目を変える", "操作ごとに状態を更新"],
    challenges: ["配列を直接変更せずに更新すること", "タスクごとのid管理", "入力欄と一覧の連動"],
    improvements: ["カテゴリ分けを追加", "ローカルストレージ保存", "期限や優先度を追加"],
    githubUrl: "#",
    demoUrl: "/apps/todo",
    lessonUrl: "#",
  },
  {
    id: 5,
    slug: "budget",
    name: "家計簿アプリ",
    category: "管理",
    summary: "支出や収入を記録し、合計金額を確認できる家計管理アプリです。",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    learned: "入力データの管理、集計処理、カテゴリ設計、表示の整理を学びました。",
    previewItems: ["食費", "交通費", "合計 ¥28,400"],
    purpose: "複数の入力データを管理し、合計やカテゴリごとの見せ方を考える練習として作成しました。",
    features: ["収支の入力", "カテゴリ管理", "合計金額の表示"],
    ideas: ["金額データを数値として扱う", "カテゴリごとに情報を整理", "カードUIで集計結果を見やすく表示"],
    challenges: ["入力データの型管理", "収入と支出の計算分岐", "一覧と合計表示の同期"],
    improvements: ["月別集計を追加", "グラフ表示を追加", "データベース保存に対応"],
    githubUrl: "#",
    demoUrl: "/apps/budget",
    lessonUrl: "#",
  },
  {
    id: 6,
    slug: "memo",
    name: "メモアプリ",
    category: "CRUD",
    summary: "メモの作成、編集、削除ができるシンプルなメモ管理アプリです。",
    technologies: ["React", "TypeScript", "Next.js"],
    learned: "CRUDの基本、コンポーネント設計、データを配列で扱う流れを学びました。",
    previewItems: ["タイトル", "本文", "保存"],
    purpose: "作成・編集・削除の流れを通して、基本的なCRUD UIを理解するために作成しました。",
    features: ["メモ作成", "メモ編集", "メモ削除"],
    ideas: ["タイトルと本文を分けて管理", "編集状態を分かりやすく切り替える", "一覧から内容を確認しやすくする"],
    challenges: ["編集中のメモを特定する処理", "入力値と保存データの切り分け", "削除後の表示更新"],
    improvements: ["検索機能を追加", "タグ付けを追加", "Next.jsのAPI RoutesやDB保存に発展"],
    githubUrl: "#",
    demoUrl: "/apps/memo",
    lessonUrl: "#",
  },
];
