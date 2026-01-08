import { useState } from "react";
import PrefectureQuiz from "./PrefectureQuiz";
import Ranking from "./Ranking";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [username, setUsername] = useState(""); // ← 追加：ユーザー名を管理
  const [inputName, setInputName] = useState("");

  const startQuiz = () => {
    if (!inputName) {
      alert("ユーザー名を入力してください");
      return;
    }
    setUsername(inputName);
    setPage("quiz");
  };

  return (
    <div className="app-container">
      {page === "home" && (
        <>
          <h1>都道府県シルエットクイズ</h1>

          {/* ユーザー名入力欄 */}
          <div>
            <label>ユーザー名：</label>
            <input
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              placeholder="名前を入力"
            />
          </div>

          <br />

          <button onClick={startQuiz}>クイズ開始</button>
          <br /><br />
          <button onClick={() => setPage("ranking")}>
            ランキングを見る
          </button>
        </>
      )}

      {page === "quiz" && (
        <PrefectureQuiz 
          username={username} 
          goHome={() => setPage("home")} 
        />
      )}

      {page === "ranking" && (
        <Ranking goHome={() => setPage("home")} />
      )}
    </div>
  );
}

export default App;