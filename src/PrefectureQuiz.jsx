// PrefectureQuizApp.jsx
import { useState, useEffect, useRef } from "react";
import "./PrefectureQuiz.css";

// 47都道府県＋地方
const prefectures = [
  { name: "北海道", file: "hokkaido.png", region: "北海道・東北地方" },
  { name: "青森県", file: "aomori.png", region: "北海道・東北地方" },
  { name: "岩手県", file: "iwate.png", region: "北海道・東北地方" },
  { name: "宮城県", file: "miyagi.png", region: "北海道・東北地方" },
  { name: "秋田県", file: "akita.png", region: "北海道・東北地方" },
  { name: "山形県", file: "yamagata.png", region: "北海道・東北地方" },
  { name: "福島県", file: "fukushima.png", region: "北海道・東北地方" },
  { name: "茨城県", file: "ibaraki.png", region: "関東地方" },
  { name: "栃木県", file: "tochigi.png", region: "関東地方" },
  { name: "群馬県", file: "gunma.png", region: "関東地方" },
  { name: "埼玉県", file: "saitama.png", region: "関東地方" },
  { name: "千葉県", file: "chiba.png", region: "関東地方" },
  { name: "東京都", file: "tokyo.png", region: "関東地方" },
  { name: "神奈川県", file: "kanagawa.png", region: "関東地方" },
  { name: "新潟県", file: "niigata.png", region: "中部地方" },
  { name: "富山県", file: "toyama.png", region: "中部地方" },
  { name: "石川県", file: "ishikawa.png", region: "中部地方" },
  { name: "福井県", file: "fukui.png", region: "中部地方" },
  { name: "山梨県", file: "yamanashi.png", region: "中部地方" },
  { name: "長野県", file: "nagano.png", region: "中部地方" },
  { name: "岐阜県", file: "gifu.png", region: "中部地方" },
  { name: "静岡県", file: "shizuoka.png", region: "中部地方" },
  { name: "愛知県", file: "aichi.png", region: "中部地方" },
  { name: "三重県", file: "mie.png", region: "近畿地方" },
  { name: "滋賀県", file: "shiga.png", region: "近畿地方" },
  { name: "京都府", file: "kyoto.png", region: "近畿地方" },
  { name: "大阪府", file: "osaka.png", region: "近畿地方" },
  { name: "兵庫県", file: "hyogo.png", region: "近畿地方" },
  { name: "奈良県", file: "nara.png", region: "近畿地方" },
  { name: "和歌山県", file: "wakayama.png", region: "近畿地方" },
  { name: "鳥取県", file: "tottori.png", region: "中国・四国地方" },
  { name: "島根県", file: "shimane.png", region: "中国・四国地方" },
  { name: "岡山県", file: "okayama.png", region: "中国・四国地方" },
  { name: "広島県", file: "hiroshima.png", region: "中国・四国地方" },
  { name: "山口県", file: "yamaguchi.png", region: "中国・四国地方" },
  { name: "徳島県", file: "tokushima.png", region: "中国・四国地方" },
  { name: "香川県", file: "kagawa.png", region: "中国・四国地方" },
  { name: "愛媛県", file: "ehime.png", region: "中国・四国地方" },
  { name: "高知県", file: "kochi.png", region: "中国・四国地方" },
  { name: "福岡県", file: "fukuoka.png", region: "九州地方" },
  { name: "佐賀県", file: "saga.png", region: "九州地方" },
  { name: "長崎県", file: "nagasaki.png", region: "九州地方" },
  { name: "熊本県", file: "kumamoto.png", region: "九州地方" },
  { name: "大分県", file: "oita.png", region: "九州地方" },
  { name: "宮崎県", file: "miyazaki.png", region: "九州地方" },
  { name: "鹿児島県", file: "kagoshima.png", region: "九州地方" },
  { name: "沖縄県", file: "okinawa.png", region: "九州地方" },
];

function PrefectureQuizApp() {
  const MAX_QUESTIONS = 10;
  const TIME_LIMIT = 10;

  const [username, setUsername] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [started, setStarted] = useState(false);
  const [viewRanking, setViewRanking] = useState(false);

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);

  const timeupSound = useRef(null);
  const correctSound = useRef(null);
  const wrongSound = useRef(null);

  const filteredPrefectures =
    selectedRegion === "all"
      ? prefectures
      : prefectures.filter((p) => p.region === selectedRegion);

  const generateNewQuestions = () => {
    const newQuestions = [];
    for (let i = 0; i < MAX_QUESTIONS; i++) {
      const correct =
        filteredPrefectures[
          Math.floor(Math.random() * filteredPrefectures.length)
        ];
      const others = filteredPrefectures
        .filter((p) => p.name !== correct.name)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      newQuestions.push({
        correctPref: correct,
        choices: [...others, correct].sort(() => Math.random() - 0.5),
        userAnswer: null,
        isCorrect: null,
      });
    }
    setQuestions(newQuestions);
    setCurrentIndex(0);
    setTimeLeft(TIME_LIMIT);
  };

  const startQuiz = () => {
    if (!username.trim()) {
      alert("名前を入力してください");
      return;
    }
    generateNewQuestions();
    setStarted(true);
  };

  const goHome = () => {
    setStarted(false);
    setUsername("");
    setSelectedRegion("all");
    setQuestions([]);
    setCurrentIndex(0);
    setViewRanking(false);
  };

  const current = questions[currentIndex] || null;

  // タイマー
  useEffect(() => {
    if (!current || current.userAnswer !== null) return;
    setTimeLeft(TIME_LIMIT);
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [currentIndex, current]);

  useEffect(() => {
    if (!current || current.userAnswer !== null) return;
    if (timeLeft === 2) timeupSound.current?.play();
  }, [timeLeft, current]);

  useEffect(() => {
    if (!current || current.userAnswer !== null) return;
    if (timeLeft <= 0) {
      setQuestions((prev) =>
        prev.map((q, i) =>
          i === currentIndex
            ? { ...q, userAnswer: "__TIMEUP__", isCorrect: false }
            : q
        )
      );
    }
  }, [timeLeft, current, currentIndex]);

  const answer = (name) => {
    if (!current || current.userAnswer !== null) return;
    const isCorrect = name === current.correctPref.name;
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === currentIndex ? { ...q, userAnswer: name, isCorrect } : q
      )
    );
    if (isCorrect) correctSound.current?.play();
    else wrongSound.current?.play();
  };

  const goNext = () => {
    if (!current || current.userAnswer === null) return;
    setCurrentIndex((i) => i + 1);
  };

  const score = questions.filter((q) => q.isCorrect).length;
  const isFinished =
    currentIndex === MAX_QUESTIONS || (currentIndex === MAX_QUESTIONS - 1 && current?.userAnswer !== null);

  // 終了時ランキング保存
  useEffect(() => {
    if (!isFinished) return;
    const records = JSON.parse(localStorage.getItem("ranking")) || [];
    records.push({
      name: username,
      score,
      accuracy: Math.round((score / MAX_QUESTIONS) * 100),
      region: selectedRegion,
      time: Date.now(),
    });
    localStorage.setItem("ranking", JSON.stringify(records));
    setTimeout(() => setViewRanking(true), 1000);
  }, [isFinished, username, score, selectedRegion]);

  // ランキング取得（全体／地域別）
  const getRanking = (region = "all") => {
  const records = JSON.parse(localStorage.getItem("ranking")) || [];

  // 地域で絞り込み（全体 or 地域別）
  const filtered =
    region === "all"
      ? records
      : records.filter((r) => r.region === region);

  // ユーザーごとのベストスコアを抽出
  const bestMap = {};

  filtered.forEach((r) => {
    const key = `${r.name}_${r.region}`;
    if (!bestMap[key] || bestMap[key].score < r.score) {
      bestMap[key] = r;
    }
  });
  // 配列に戻してスコア順にソート
  return Object.values(bestMap).sort((a, b) => b.score - a.score);
};

//ランキング削除
const resetRanking = () => {
  if (window.confirm("ランキングをすべて削除しますか？")) {
    localStorage.removeItem("ranking");
    setSelectedRegion("all"); // 表示リセット
  }
};

  // --- UI ---

  // ランキング画面
  if (viewRanking) {
    const regions = ["all", "北海道・東北地方","関東地方","中部地方","近畿地方","中国・四国地方","九州地方"];
    return (
      <div className="ranking-container">
        <h2>ランキング</h2>
        <div style={{ marginBottom: "10px" }}>
          <button onClick={goHome}>ホームに戻る</button>
          <button
            onClick={resetRanking}
            style={{ marginLeft: "10px", backgroundColor: "#e74c3c", color: "white" }}
        >
          ランキングをリセット
          </button>
      </div>

        <div className="region-select">
          {regions.map((r) => (
            <button key={r} onClick={() => setSelectedRegion(r)}>
              {r === "all" ? "全体" : r}
            </button>
          ))}
        </div>
        <table>
          <thead>
            <tr>
              <th>順位</th>
              <th>名前</th>
              <th>スコア</th>
              <th>正答率</th>
              <th>地域</th>
            </tr>
          </thead>
          <tbody>
            {getRanking(selectedRegion).map((r, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{r.name}</td>
                <td>{r.score}</td>
                <td>{r.accuracy}%</td>
                <td>{r.region}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // 名前＋地域入力画面
  if (!started) {
    return (
      <div className="start-container">
        <h2>都道府県クイズ</h2>
        <div>
          <label>名前: </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label>出題地域: </label>
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
          >
            <option value="all">すべて</option>
            <option value="北海道・東北地方">北海道・東北地方</option>
            <option value="関東地方">関東地方</option>
            <option value="中部地方">中部地方</option>
            <option value="近畿地方">近畿地方</option>
            <option value="中国・四国地方">中国・四国地方</option>
            <option value="九州地方">九州地方</option>
          </select>
        </div>
        <button onClick={startQuiz}>クイズ開始</button>
      </div>
    );
  }

  // クイズ画面
  return (
    <div className="quiz-container">
      <audio ref={timeupSound} src="/sounds/timeup.mp3" preload="auto" />
      <audio ref={correctSound} src="/sounds/correct.mp3" preload="auto" />
      <audio ref={wrongSound} src="/sounds/wrong.mp3" preload="auto" />

      <div className="quiz-header">
        {currentIndex > 0 && (
          <button className="nav-button left" onClick={() => setCurrentIndex((i) => i - 1)}>
            ← 前の問題
          </button>
        )}
        <div className="header-center">{username} さんの都道府県クイズ</div>
        {current?.userAnswer !== null && currentIndex < MAX_QUESTIONS - 1 && (
          <button className="nav-button right" onClick={goNext}>
            次の問題 →
          </button>
        )}
      </div>

      <div className="score-bar">
        <div>第 {currentIndex + 1} 問 / {MAX_QUESTIONS}</div>
        <div>スコア: {score}</div>
      </div>

      {current?.userAnswer === null && <div className="timer">残り時間：{timeLeft} 秒</div>}

      {current?.userAnswer !== null && (
        <div className="result-area">
          {current.userAnswer === "__TIMEUP__"
            ? `⌛ 時間切れ（${current.correctPref.name}）`
            : current.isCorrect
            ? "⭕ 正解！"
            : `❌ 不正解（${current.correctPref.name}）`}
        </div>
      )}

      <img className="quiz-image" src={`/prefectures/${current?.correctPref.file}`} alt="都道府県" />

      <div className="choices-grid">
        {current?.choices.map((p, index) => {
          const isSelected = current.userAnswer === p.name;
          const isCorrect = current.userAnswer && p.name === current.correctPref.name;
          return (
            <button
              key={p.name}
              className={`choice-button color-${index} ${isSelected ? "selected" : ""} ${isCorrect ? "correct" : ""}`}
              onClick={() => answer(p.name)}
              disabled={current.userAnswer !== null}
            >
              {p.name}
            </button>
          );
        })}
      </div>

      <button className="go-home" onClick={goHome}>ホームに戻る</button>
    </div>
  );
}

export default PrefectureQuizApp;
