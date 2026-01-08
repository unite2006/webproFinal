import { useEffect, useState } from "react";
import "./Ranking.css";

function Ranking({ goHome }) {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("ranking")) || [];

    // ★ 点数の高い順に並び替え
    const sorted = saved
        .sort((a, b) => {
            //①点数が違うなら点数優先（高い順）
            if(b.score !== a.score) {
                return b.score - a.score;
            } 
            //②点数が同じなら新しい順
            return b.time - a.time;
        })
        .slice(0, 5);

    setRecords(sorted);
  }, []);

  return (
    <div>
      <h2>ランキング</h2>

      {records.length === 0 && <p>まだ記録がありません</p>}

      <div className="ranking-header">
        <span>順位</span>
        <span>名前</span>
        <span>点数</span>
        <span>正答率</span>
      </div>

      {records.map((r, i) => (
        <div className="ranking-row" key={i}>
            <span>{i + 1}</span>
            <span>{r.name}</span>
            <span>{r.score}</span>
            <span>{r.accuracy}</span>
        </div>
      ))}  

      <button onClick={goHome}>ホームに戻る</button>
    </div>
  );
}

export default Ranking;
