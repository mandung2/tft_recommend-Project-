import { useState } from "react";
import { Link } from "react-router";
import "../css/list.css";

// ===== 화면 확인용 가짜 데이터 (나중에 Spring API로 바꿈) =====
// 덱 10개씩 만들어 주는 함수 (start번부터)
function makeMetas(start) {
  const list = [];
  for (let i = start; i < start + 10; i++) {
    list.push({
      metaId: i,
      metaName: `[메타 이름] ${i}`,
      traits: ["[시너지 A]", "[시너지 B]"],
      avgPlacement: (3.1 + i * 0.07).toFixed(2),
      top4Rate: 68 - i,
      winRate: 18 - Math.floor(i / 2),
      games: 400 - (i % 6) * 40,
      units: [1, 2, 3, 4, 5, 6, 7, 8],
    });
  }
  return list;
}

const SORTS = [
  { key: "avg", label: "평균 등수순" },
  { key: "top4", label: "순방률순" },
  { key: "games", label: "판 수순" },
];

function MetaRank() {
  const [metas, setMetas] = useState(makeMetas(1));   // 지금까지 보여 준 메타
  const [sort, setSort] = useState("avg");            // 정렬 기준

  // 정렬: 복사해서 정렬한다
  const sorted = [...metas];
  if (sort === "avg") {
    sorted.sort((a, b) => a.avgPlacement - b.avgPlacement);
  } else if (sort === "top4") {
    sorted.sort((a, b) => b.top4Rate - a.top4Rate);
  } else {
    sorted.sort((a, b) => b.games - a.games);
  }

  // 더 보기: 다음 10개를 뒤에 이어 붙인다 (나중에 fetch로 바꿈)
  const loadMore = () => {
    setMetas([...metas, ...makeMetas(metas.length + 1)]);
  };

  return (
    <>
      <Link to="/" className="back">‹ 홈으로</Link>

      <div className="page-title">
        <h1>메타 순위 ♛</h1>
        <p className="sub">
          기물 선택 없이, 지금 패치에서 성적이 좋은 덱 · 패치 [00.00] · 20판 이상 · 총 {metas.length}개
        </p>
      </div>

      {/* 정렬 탭 */}
      <div className="list-tools">
        <span className="sub">순방률 = 4등 이내로 끝난 비율</span>
        <div className="tabs">
          {SORTS.map((s) => (
            <button key={s.key} type="button"
              className={sort === s.key ? "btn btn-primary" : "btn"}
              onClick={() => setSort(s.key)}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* 순위 목록 */}
      <div className="deck-rows">
        {sorted.map((meta, i) => (
          <div key={meta.metaId} className="card deck-row">
            <span className={`rank-no no${i + 1}`}>{i + 1}</span>

            <div className="deck-row-main">
              <div className="deck-row-title">
                <h3>{meta.metaName}</h3>
                {meta.traits.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
              <div className="deck-units">
                {meta.units.map((n) => <span key={n} className="unit"></span>)}
              </div>
            </div>

            <div className="deck-row-stats">
              <div><span className="sub">평균 등수</span><b>{meta.avgPlacement}</b></div>
              <div><span className="sub">순방률</span><b>{meta.top4Rate}%</b></div>
              <div><span className="sub">1등 비율</span><b>{meta.winRate}%</b></div>
              <div><span className="sub">판 수</span><b>{meta.games}</b></div>
            </div>

            <Link to={`/recommend/detail/${meta.metaId}`} className="btn">상세 ›</Link>
          </div>
        ))}
      </div>

      <button type="button" className="btn more-btn" onClick={loadMore}>더 보기 (10개씩) ↓</button>
    </>
  );
}
export default MetaRank;