import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import "../css/detail.css";

// Data Dragon (라이엇 공식 게임 데이터)
const DD_URL = "https://ddragon.leagueoflegends.com/cdn/16.24.1";

function MetaDetail() {
  const { id } = useParams();        // 주소의 /recommend/detail/{id} 값
  const navigate = useNavigate();

  const [meta, setMeta] = useState(null);       // 메타 통계 + 핵심 기물
  const [items, setItems] = useState({});       // 기물별 아이템 ID
  const [champs, setChamps] = useState({});     // 기물 ID → 이름·코스트·이미지
  const [itemInfo, setItemInfo] = useState({}); // 아이템 ID → 이름·이미지

  // 메타 상세 (Spring)
  useEffect(() => {
    fetch("/api/meta/detail/" + id)
      .then((res) => res.json())
      .then((data) => {
        setMeta(data.meta);
        setItems(data.items);
      });
  }, [id]);

  // 기물·아이템 정보 (Data Dragon)
  useEffect(() => {
    fetch(DD_URL + "/data/ko_KR/tft-champion.json")
      .then((res) => res.json())
      .then((data) => setChamps(data.data));

    fetch(DD_URL + "/data/ko_KR/tft-item.json")
      .then((res) => res.json())
      .then((data) => setItemInfo(data.data));
  }, []);

  // 아직 불러오는 중
  if (meta === null) {
    return <p className="sub">불러오는 중…</p>;
  }

  return (
    <>
      {/* 이전 화면(메인·추천 목록·메타 순위 중 온 곳)으로 */}
      <button type="button" className="back-btn" onClick={() => navigate(-1)}>‹ 목록으로</button>

      {/* ===== 덱 요약 ===== */}
      <section className="card detail-head">
        <div className="detail-title">
          <span className="sub">시즌 19 · 패치 19.2b · 메타 번호 {id}</span>
          <h1>{meta.metaName}</h1>
        </div>

        <div className="detail-stats">
          <div><span className="sub">평균 등수</span><b>{meta.avgPlacement}</b></div>
          <div><span className="sub">순방률 (4등 이내)</span><b>{meta.top4Rate}%</b></div>
          <div><span className="sub">1등 비율</span><b>{meta.winRate}%</b></div>
          <div><span className="sub">판 수</span><b>{meta.games}</b></div>
        </div>
      </section>

      {/* ===== 핵심 기물 + 추천 아이템 ===== */}
      <section className="card detail-section">
        <div className="detail-section-head">
          <h2>핵심 기물</h2>
          <span className="sub">이 메타에서 많이 쓰인 순 8개</span>
        </div>

        <div className="detail-units">
          {meta.units.map((unitId) => {
            const c = champs[unitId];                   // Data Dragon 기물 정보
            const unitItems = items[unitId] || [];      // 이 기물의 아이템 ID들
            return (
              <div key={unitId} className="detail-unit">
                <img src={DD_URL + "/img/tft-champion/" + unitId + ".png"} alt={unitId}
                  className={c ? `unit big cost${c.cost}` : "unit big"} />
                <b>{c ? c.name : unitId}</b>
                {c && <span className="sub">{c.cost}코스트</span>}
                <div className="items">
                  {unitItems.map((itemId) => {
                    const it = itemInfo[itemId];        // Data Dragon 아이템 정보
                    if (!it) return null;               // Data Dragon에 없는 아이템은 건너뜀
                    return (
                      <span key={itemId} className="item-wrap">
                        <img src={DD_URL + "/img/tft-item/" + it.image.full} alt={it.name} className="item" />
                        <span className="tooltip">{it.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
        <p className="sub note">※ 기물 아래 작은 그림 = 이 메타에서 그 기물에 많이 낀 아이템 (마우스를 올리면 이름)</p>
      </section>

      <div className="detail-bottom">
        <button type="button" className="btn" onClick={() => navigate(-1)}>목록으로</button>
        <Link to="/" className="btn btn-primary">다른 기물로 다시 추천받기</Link>
      </div>
    </>
  );
}
export default MetaDetail;