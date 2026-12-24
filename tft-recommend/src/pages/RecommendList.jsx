import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import "../css/list.css";

// Data Dragon (라이엇 공식 게임 데이터)
const DD_URL = "https://ddragon.leagueoflegends.com/cdn/16.24.1";
const unitImage = (id) => DD_URL + "/img/tft-champion/" + id + ".png";

const SORTS = [
  { key: "recommend", label: "추천순" },
  { key: "avg", label: "평균 등수순" },
  { key: "top4", label: "순방률순" },
];

function RecommendList() {
  const { units } = useParams();                       // 없으면 undefined
  const ids = units ? units.split(",") : [];           // 없으면 빈 배열

  const [myUnits, setMyUnits] = useState([]);      // 내가 고른 기물 (이름·코스트)
  const [decks, setDecks] = useState([]);          // 추천 덱 전체
  const [sort, setSort] = useState("recommend");   // 정렬 기준
  const [count, setCount] = useState(10);          // 지금 몇 개까지 보여 주는지

  // 내가 고른 기물 : Data Dragon에서 이름·코스트 찾기
  useEffect(() => {
    fetch(DD_URL + "/data/ko_KR/tft-champion.json")
      .then((res) => res.json())
      .then((champData) => {
        const list = [];
        ids.forEach((id) => {
          const c = champData.data[id];
          if (c) list.push({ id: c.id, name: c.name, cost: c.cost });
        });
        setMyUnits(list);
      });
  }, [units]);

  // 추천 덱 : 메타 전체를 받아서 메인과 같은 방식으로 계산
  useEffect(() => {
    fetch("/api/meta/rank")
      .then((res) => res.json())
      .then((data) => {
        const list = [];
        data.forEach((meta) => {
          const match = meta.units.filter((id) => ids.includes(id)).length;
          if (match > 0) {
            list.push({ ...meta, match: match });
          }
        });
        setDecks(list);
      });
  }, [units]);

  // 정렬: 원래 배열은 그대로 두고 복사해서 정렬한다
  const sorted = [...decks];
  if (sort === "recommend") {
    sorted.sort((a, b) => b.match - a.match || a.avgPlacement - b.avgPlacement);
  } else if (sort === "avg") {
    sorted.sort((a, b) => a.avgPlacement - b.avgPlacement);
  } else {
    sorted.sort((a, b) => b.top4Rate - a.top4Rate);
  }

  // 앞에서 count개만 보여 주기
  const shown = sorted.slice(0, count);

  // 더 보기: 10개 더
  const loadMore = () => {
    setCount(count + 10);
  };
  
  
  // 네비에서 바로 들어와서 고른 기물이 없을 때
  if (ids.length === 0) {
    return (
      <>
        <div className="page-title">
          <h1>나에게 맞는 덱 추천</h1>
          <p className="sub">메인에서 가지고 있는 기물을 먼저 골라 주세요</p>
        </div>
        <Link to="/" className="btn btn-primary">기물 고르러 가기 →</Link>
      </>
    );
  }
  return (
    <>
      <Link to="/" className="back">‹ 기물 다시 고르기</Link>

      <div className="page-title">
        <h1>나에게 맞는 덱 추천</h1>
        <p className="sub">
          고른 기물이 많이 들어간 덱 순 · 같으면 평균 등수 좋은 순 · 패치 19.2b · 20판 이상 · 총 {decks.length}개
        </p>
      </div>

      {/* 내가 고른 기물 */}
      <section className="card my-pick">
        <span className="sub">내가 고른 기물 <b>{myUnits.length}</b>개</span>
        <div className="my-pick-units">
          {myUnits.map((u) => (
            <div key={u.id} className="my-pick-unit">
              <img src={unitImage(u.id)} alt={u.name} className={`unit cost${u.cost}`} />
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

      {/* 추천이 없을 때 */}
      {decks.length === 0 && (
        <p className="sub">고른 기물로 갈 만한 덱이 없어요. 다른 기물도 골라 보세요!</p>
      )}

      {/* 추천 목록 */}
      <div className="deck-rows">
        {shown.map((deck, i) => (
          <div key={deck.metaId} className="card deck-row">
            <span className={`rank-no no${i + 1}`}>{i + 1}</span>

            <div className="deck-row-main">
              <div className="deck-row-title">
                <h3>{deck.metaName}</h3>
                <span className="chip match">기물 일치 {deck.match}/{deck.units.length}</span>
              </div>
              <div className="deck-units">
                {deck.units.map((id) => (
                  <img key={id} src={unitImage(id)} alt={id}
                    className={ids.includes(id) ? "unit mine" : "unit"} />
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

      {count < sorted.length && (
        <button type="button" className="btn more-btn" onClick={loadMore}>더 보기 (10개씩) ↓</button>
      )}
    </>
  );
}
export default RecommendList;