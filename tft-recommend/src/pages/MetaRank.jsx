import { useState, useEffect } from "react";
import { Link } from "react-router";
import "../css/list.css";

// Data Dragon 기물 이미지 (아이콘 이름 = 기물 ID)
const DD_URL = "https://ddragon.leagueoflegends.com/cdn/16.24.1";
const unitImage = (id) => DD_URL + "/img/tft-champion/" + id + ".png";

const SORTS = [
  { key: "avg", label: "평균 등수순" },
  { key: "top4", label: "순방률순" },
  { key: "games", label: "판 수순" },
];

function MetaRank() {
  const [metas, setMetas] = useState([]);       // 전체 메타 (Spring에서 받아 옴)
  const [sort, setSort] = useState("avg");      // 정렬 기준
  const [count, setCount] = useState(10);       // 지금 몇 개까지 보여 주는지

  // 화면 열릴 때 메타 순위 불러오기
  useEffect(() => {
    fetch("/api/meta/rank")
      .then((res) => res.json())
      .then((data) => setMetas(data));
  }, []);

  // 정렬: 복사해서 정렬한다
  const sorted = [...metas];
  if (sort === "avg") {
    sorted.sort((a, b) => a.avgPlacement - b.avgPlacement);
  } else if (sort === "top4") {
    sorted.sort((a, b) => b.top4Rate - a.top4Rate);
  } else {
    sorted.sort((a, b) => b.games - a.games);
  }

  // 앞에서 count개만 보여 주기
  const shown = sorted.slice(0, count);

  // 더 보기: 10개 더 보여 주기
  const loadMore = () => {
    setCount(count + 10);
  };

  return (
    <>
      <Link to="/" className="back">‹ 홈으로</Link>

      <div className="page-title">
        <h1>메타 순위 ♛</h1>
        <p className="sub">
          기물 선택 없이, 지금 패치에서 성적이 좋은 덱 · 패치 19.2b · 20판 이상 · 총 {metas.length}개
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

      {/* 데이터가 없을 때 */}
      {metas.length === 0 && (
        <p className="sub">아직 20판 이상 모인 메타가 없어요. 데이터를 더 모으는 중이에요.</p>
      )}

      {/* 순위 목록 */}
      <div className="deck-rows">
        {shown.map((meta, i) => (
          <div key={meta.metaId} className="card deck-row">
            <span className={`rank-no no${i + 1}`}>{i + 1}</span>

             <div className="deck-row-main">
              <div className="deck-row-title">
                <h3>{meta.metaName}</h3>
              </div>
              <div className="deck-units">
                {meta.units.map((id) => (
                  <img key={id} src={unitImage(id)} alt={id} className="unit" />
                ))}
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

      {/* 더 보여 줄 게 남았을 때만 버튼 */}
      {count < sorted.length && (
        <button type="button" className="btn more-btn" onClick={loadMore}>더 보기 (10개씩) ↓</button>
      )}
    </>
  );
}
export default MetaRank;