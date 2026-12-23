import { useState } from "react";
import { Link } from "react-router";
import "../css/main.css";  

// ===== 화면 확인용 가짜 데이터 (나중에 Data Dragon · Spring API로 바꿈) =====
// cost : 1~5, 7코스트 / unlock : 해금해야 쓸 수 있는 기물인지 (tft-unlockable.json에 있으면 true)
const UNITS = [];
[1, 2, 3, 4, 5, 7].forEach((cost) => {
  const count = cost === 7 ? 4 : 6;
  for (let i = 1; i <= count; i++) {
    UNITS.push({
      id: `unit${cost}_${i}`,
      name: `${cost}코 기물${i}`,
      cost: cost,
      unlock: cost === 7 || i === 6,                         // 화면 확인용: 7코 전부 + 코스트마다 1개
      unlockText: "[해금 조건] 예: 레벨 7 + 특정 시너지 활성화",
    });
  }
});

const RECOMMENDS = [
  { metaId: 1, metaName: "[시너지 A + 시너지 B]", match: "5/8", avgPlacement: 3.42, top4Rate: 61, games: 120 },
  { metaId: 2, metaName: "[시너지 C + 시너지 D]", match: "4/8", avgPlacement: 3.88, top4Rate: 55, games: 96 },
  { metaId: 3, metaName: "[시너지 E + 시너지 F]", match: "4/9", avgPlacement: 4.01, top4Rate: 52, games: 74 },
];

const RANKS = [
  { metaId: 4, metaName: "[메타 이름]", avgPlacement: 3.12, top4Rate: 66 },
  { metaId: 5, metaName: "[메타 이름]", avgPlacement: 3.35, top4Rate: 62 },
  { metaId: 6, metaName: "[메타 이름]", avgPlacement: 3.51, top4Rate: 60 },
  { metaId: 7, metaName: "[메타 이름]", avgPlacement: 3.64, top4Rate: 58 },
  { metaId: 8, metaName: "[메타 이름]", avgPlacement: 3.70, top4Rate: 57 },
];

const COST_TABS = ["전체", 1, 2, 3, 4, 5, 7];

function Main() {
  const [selected, setSelected] = useState([]);     // 내가 고른 기물 (최대 10개)
  const [cost, setCost] = useState("전체");          // 지금 보고 있는 코스트 탭
  const [keyword, setKeyword] = useState("");        // 기물 검색어
  const [showResult, setShowResult] = useState(false); // 추천 결과를 보여 줄지

  // 기물 누르기 → 내 기물에 추가
  const addUnit = (unit) => {
    if (selected.length >= 10) return;                       // 10개까지만
    if (selected.some((u) => u.id === unit.id)) return;       // 이미 고른 기물이면 무시
    setSelected([...selected, unit]);
  };

  // 내 기물 칸 누르기 → 빼기
  const removeUnit = (id) => {
    setSelected(selected.filter((u) => u.id !== id));
  };

  const reset = () => {
    setSelected([]);
    setShowResult(false);
  };

  // 코스트 탭 + 검색어로 걸러진 기물 목록
  const filtered = UNITS.filter(
    (u) => (cost === "전체" || u.cost === cost) && u.name.includes(keyword)
  );

  // 내 기물 10칸 (비어 있는 칸은 undefined)
  const slots = [];
  for (let i = 0; i < 10; i++) slots.push(selected[i]);

  return (
    <>
      {/* ===== 히어로 ===== */}
      <section className="hero">
        <div>
          <h1>
            지금 가진 기물로,<br />
            <span className="point">다음에 갈 덱</span>을 찾아보세요!
          </h1>
          <p>보유한 기물을 고르면, 고랭크 경기 데이터로 가장 어울리는 덱을 추천해 드려요 ✦</p>
        </div>
        <div className="hero-mascot">
          <img src="/images/mascot.png" alt="마스코트" />
        </div>
      </section>

      {/* ===== ① 현재 기물 선택 ===== */}
      <section className="card section">
        <div className="section-head">
          <span className="step">1</span>
          <div>
            <h2>현재 기물 선택</h2>
            <p className="sub">보유한 기물을 코스트별로 고르거나 검색해 보세요 (최대 10개)</p>
          </div>
          <input className="input search" value={keyword}
            onChange={(e) => setKeyword(e.target.value)} placeholder="⌕ 기물 검색하기…" />
        </div>

        <div className="my-units">
          <span className="sub">내 기물 <b>{selected.length}</b>/10</span>
          {slots.map((unit, i) =>
            unit ? (
              <button key={i} type="button" className={`slot cost${unit.cost}`}
                onClick={() => removeUnit(unit.id)} title="누르면 빠져요">
                {unit.cost}코
              </button>
            ) : (
              <span key={i} className="slot empty">+</span>
            )
          )}
          <button type="button" className="btn reset" onClick={reset}>↺ 초기화</button>
        </div>

        <div className="tabs">
          {COST_TABS.map((c) => (
            <button key={c} type="button"
              className={cost === c ? "btn btn-primary" : "btn"}
              onClick={() => setCost(c)}>
              {c === "전체" ? "전체" : `${c}코스트`}
            </button>
          ))}
        </div>

        <div className="unit-grid">
          {filtered.map((unit) => (
            <button key={unit.id} type="button"
              className={selected.some((u) => u.id === unit.id) ? "unit-pick picked" : "unit-pick"}
              onClick={() => addUnit(unit)}
              title={unit.unlock ? unit.unlockText : unit.name}>
              <span className={`unit cost${unit.cost}`}></span>
              <span>{unit.name}</span>
              {unit.unlock && <span className="lock">🔒</span>}
            </button>
          ))}
        </div>

        <button type="button" className="btn btn-primary btn-full"
          disabled={selected.length === 0} onClick={() => setShowResult(true)}>
          ✦ 내 기물로 덱 추천받기 →
        </button>
      </section>

      {/* ===== ② 나에게 맞는 덱 추천 ===== */}
      <section className="card section">
        <div className="section-head">
          <span className="step">2</span>
          <div>
            <h2>나에게 맞는 덱 추천</h2>
            <p className="sub">고른 기물이 많이 들어간 덱 중 성적이 좋은 순</p>
          </div>
          {showResult && <Link to="/recommend/forme" className="more">더보기 ›</Link>}
        </div>

        {showResult ? (
          <div className="deck-list">
            {RECOMMENDS.map((deck, i) => (
              <div key={deck.metaId} className={i === 0 ? "deck deck-first" : "deck"}>
                <div className="deck-top">
                  <span className="chip rank-chip">♛ 추천 {i + 1}위</span>
                  <span className="chip match">기물 일치 {deck.match}</span>
                </div>
                <h3>{deck.metaName}</h3>
                <div className="deck-units">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <span key={n} className="unit"></span>)}
                </div>
                <p className="sub">
                  평균 {deck.avgPlacement}등 · 순방률 {deck.top4Rate}% · {deck.games}판
                </p>
                <Link to={`/recommend/detail/${deck.metaId}`} className="btn">덱 상세 보기 →</Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-msg">기물을 고르고 [내 기물로 덱 추천받기]를 눌러 주세요</p>
        )}
      </section>

      {/* ===== ③ 메타 순위 ===== */}
      <section className="card section">
        <div className="section-head">
          <span className="step">3</span>
          <div>
            <h2>메타 순위 ♛</h2>
            <p className="sub">기물 선택 없이, 지금 패치에서 가장 강한 덱</p>
          </div>
          <Link to="/recommend/rank" className="more">더보기 ›</Link>
        </div>

        <div className="rank-list">
          {RANKS.map((deck, i) => (
            <Link key={deck.metaId} to={`/recommend/detail/${deck.metaId}`} className="rank">
              <span className={`rank-no no${i + 1}`}>{i + 1}</span>
              <div>
                <b>{deck.metaName}</b>
                <p className="sub">평균 {deck.avgPlacement}등 · 순방 {deck.top4Rate}%</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
export default Main;