import { useState, useEffect } from "react";
import { Link } from "react-router";
import "../css/main.css";

// Data Dragon (라이엇 공식 게임 데이터, 키 필요 없음)
const DD_URL = "https://ddragon.leagueoflegends.com/cdn/16.24.1";

// 기물 ID → 얼굴 이미지 주소 (Data Dragon 아이콘 이름 = 기물 ID)
const unitImage = (id) => DD_URL + "/img/tft-champion/" + id + ".png";

const COST_TABS = ["전체", 1, 2, 3, 4, 5, 7];

function Main() {
  const [selected, setSelected] = useState([]);       // 내가 고른 기물 (최대 10개)
  const [cost, setCost] = useState("전체");            // 지금 보고 있는 코스트 탭
  const [keyword, setKeyword] = useState("");          // 기물 검색어
  const [showResult, setShowResult] = useState(false); // 추천 결과를 보여 줄지
  const [units, setUnits] = useState([]);             // 전체 기물 (Data Dragon)
  const [metas, setMetas] = useState([]);             // 전체 메타 (핵심 기물 포함)
  const [recommends, setRecommends] = useState([]);   // 추천 결과

  // 화면 열릴 때 기물 목록 만들기 : 해금 기물 목록 → 전체 기물 목록
  useEffect(() => {
    fetch(DD_URL + "/data/ko_KR/tft-unlockable.json")
      .then((res) => res.json())
      .then((unlockData) => {
        fetch(DD_URL + "/data/ko_KR/tft-champion.json")
          .then((res) => res.json())
          .then((champData) => {
            const list = [];
            for (const key in champData.data) {
              const c = champData.data[key];
              list.push({
                id: c.id,                                            // DA_Jax19
                name: c.name,                                        // 잭스
                cost: c.cost,                                        // 1~5, 7
                image: DD_URL + "/img/" + c.image.group + "/" + c.image.icon,
                unlock: unlockData.data[c.id] !== undefined,         // 해금 목록에 있으면 🔒
              });
            }
            list.sort((a, b) => a.cost - b.cost);                    // 코스트 순
            setUnits(list);
          });
      });
  }, []);

  // 화면 열릴 때 메타 순위 전체 불러오기
  useEffect(() => {
    fetch("/api/meta/rank")
      .then((res) => res.json())
      .then((data) => setMetas(data));
  }, []);

  const ranks = metas.slice(0, 5);                     // 메타 순위 TOP5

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
    setRecommends([]);
    setShowResult(false);
  };

  // 덱 추천 : 고른 기물이 핵심 기물 8개 중 몇 개 겹치는지
  const recommend = () => {
    const ids = selected.map((u) => u.id);          // 고른 기물 ID 목록

    const list = [];
    metas.forEach((meta) => {
      const match = meta.units.filter((id) => ids.includes(id)).length;
      if (match > 0) {
        list.push({ ...meta, match: match });       // 메타 정보 + 겹친 수
      }
    });

    // 겹친 수 많은 순 → 같으면 평균 등수 좋은 순
    list.sort((a, b) => {
      if (a.match !== b.match) return b.match - a.match;
      return a.avgPlacement - b.avgPlacement;
    });

    setRecommends(list);
    setShowResult(true);
  };

  // 코스트 탭 + 검색어로 걸러진 기물 목록
  const filtered = units.filter(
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
                onClick={() => removeUnit(unit.id)} title={unit.name + " (누르면 빠져요)"}>
                <img src={unit.image} alt={unit.name} />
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
              title={unit.name}>
              <img src={unit.image} alt={unit.name} className={`unit cost${unit.cost}`} />
              <span>{unit.name}</span>
              {unit.unlock && <span className="lock">🔒</span>}
            </button>
          ))}
        </div>

        <button type="button" className="btn btn-primary btn-full"
          disabled={selected.length === 0} onClick={recommend}>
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
          {showResult && <Link to={`/recommend/forme/${selected.map((u) => u.id).join(",")}`} className="more">더보기 ›</Link>}
        </div>

        {showResult ? (
          recommends.length === 0 ? (
            <p className="empty-msg">고른 기물로 갈 만한 덱이 없어요. 다른 기물도 골라 보세요!</p>
          ) : (
            <div className="deck-list">
              {recommends.slice(0, 3).map((deck, i) => (
                <div key={deck.metaId} className={i === 0 ? "deck deck-first" : "deck"}>
                  <div className="deck-top">
                    <span className="chip rank-chip">♛ 추천 {i + 1}위</span>
                    <span className="chip match">기물 일치 {deck.match}/{deck.units.length}</span>
                  </div>
                  <h3>{deck.metaName}</h3>
                  <div className="deck-units">
                    {deck.units.map((id) => (
                      <img key={id} src={unitImage(id)} alt={id} className="unit" />
                    ))}
                  </div>
                  <p className="sub">
                    평균 {deck.avgPlacement}등 · 순방률 {deck.top4Rate}% · {deck.games}판
                  </p>
                  <Link to={`/recommend/detail/${deck.metaId}`} className="btn">덱 상세 보기 →</Link>
                </div>
              ))}
            </div>
          )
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
          {ranks.length === 0 && <p className="empty-msg">아직 데이터를 모으는 중이에요</p>}
          {ranks.map((deck, i) => (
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