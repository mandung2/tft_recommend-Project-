import { useState } from "react";
import { Link } from "react-router";

// ===== 화면 확인용 가짜 데이터 (나중에 Spring API로 바꿈) =====
// 내가 고른 기물 (나중에는 메인에서 고른 기물을 주소로 받아 옴)
const MY_UNITS = [
  { id: "u1", name: "기물1", cost: 1 },
  { id: "u2", name: "기물2", cost: 2 },
  { id: "u3", name: "기물3", cost: 3 },
  { id: "u4", name: "기물4", cost: 4 },
  { id: "u5", name: "기물5", cost: 5 },
];

// 덱 10개씩 만들어 주는 함수 (start번부터)
function makeDecks(start) {
  const list = [];
  for (let i = start; i < start + 10; i++) {
    list.push({
      metaId: i,
      metaName: `[시너지 A + 시너지 B] ${i}`,
      traits: ["[시너지 A] 6", "[시너지 B] 4"],
      match: Math.max(1, 5 - Math.floor((i - 1) / 3)),     // 기물 일치 수 (5, 5, 5, 4, 4, 4 …)
      avgPlacement: (3.2 + (i % 7) * 0.15).toFixed(2),
      top4Rate: 65 - (i % 9) * 2,
      games: 300 - i * 9,
      // 덱의 기물 8개 중 앞쪽 일부가 내 기물이라고 가정
      units: [0, 1, 2, 3, 4, 5, 6, 7].map((n) => ({ id: `d${i}_${n}`, mine: n < Math.max(1, 5 - Math.floor((i - 1) / 3)) })),
    });
  }
  return list;
}

const SORTS = [
  { key: "recommend", label: "추천순" },
  { key: "avg", label: "평균 등수순" },
  { key: "top4", label: "순방률순" },
];

function RecommendList() {
  const [decks, setDecks] = useState(makeDecks(1));   // 지금까지 보여 준 덱
  const [sort, setSort] = useState("recommend");      // 정렬 기준

  // 정렬: 원래 배열은 그대로 두고 복사해서 정렬한다
  const sorted = [...decks];
  if (sort === "recommend") {
    sorted.sort((a, b) => b.match - a.match || a.avgPlacement - b.avgPlacement);
  } else if (sort === "avg") {
    sorted.sort((a, b) => a.avgPlacement - b.avgPlacement);
  } else {
    sorted.sort((a, b) => b.top4Rate - a.top4Rate);
  }

  // 더 보기: 다음 10개를 뒤에 이어 붙인다 (나중에 fetch로 바꿈)
  const loadMore = () => {
    setDecks([...decks, ...makeDecks(decks.length + 1)]);
  };

  return (
    <>
      <Link to="/" className="back">‹ 기물 다시 고르기</Link>

      <div className="page-title">
        <h1>나에게 맞는 덱 추천</h1>
        <p className="sub">
          고른 기물이 많이 들어간 덱 순 · 같으면 평균 등수 좋은 순 · 패치 [00.00] · 20판 이상 · 총 {decks.length}개
        </p>
      </div>

      {/* 내가 고른 기물 */}
      <section className="card my-pick">
        <span className="sub">내가 고른 기물 <b>{MY_UNITS.length}</b>개</span>
        <div className="my-pick-units">
          {MY_UNITS.map((u) => (
            <div key={u.id} className="my-pick-unit">
              <span className={`unit cost${u.cost}`}></span>
              <span className="sub">{u.name}</span>
            </div>
          ))}
        </div>
        <Link to="/" className="btn">기물 바꾸기</Link>
      </section>

      {/* 정렬 탭 */}
      <div className="list-tools">
        <span className="sub">굵은 테두리 기물 = 내가 고른 기물</span>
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

      {/* 추천 목록 */}
      <div className="deck-rows">
        {sorted.map((deck, i) => (
          <div key={deck.metaId} className="card deck-row">
            <span className={`rank-no no${i + 1}`}>{i + 1}</span>

            <div className="deck-row-main">
              <div className="deck-row-title">
                <h3>{deck.metaName}</h3>
                <span className="chip match">기물 일치 {deck.match}/{MY_UNITS.length}</span>
                {deck.traits.map((t) => <span key={t} className="chip">{t}</span>)}
              </div>
              <div className="deck-units">
                {deck.units.map((u) => (
                  <span key={u.id} className={u.mine ? "unit mine" : "unit"}></span>
                ))}
              </div>
            </div>

            <div className="deck-row-stats">
              <div><span className="sub">평균 등수</span><b>{deck.avgPlacement}</b></div>
              <div><span className="sub">순방률</span><b>{deck.top4Rate}%</b></div>
              <div><span className="sub">판 수</span><b>{deck.games}</b></div>
            </div>

            <Link to={`/recommend/detail/${deck.metaId}`} className="btn">상세 ›</Link>
          </div>
        ))}
      </div>

      <button type="button" className="btn more-btn" onClick={loadMore}>더 보기 (10개씩) ↓</button>
    </>
  );
}
export default RecommendList;