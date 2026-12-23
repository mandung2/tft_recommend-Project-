import { Link, useNavigate, useParams } from "react-router";
import "../css/detail.css";

// ===== 화면 확인용 가짜 데이터 (나중에 Spring API + Data Dragon으로 바꿈) =====
const META = {
  metaName: "[시너지 A + 시너지 B]",
  traits: ["[시너지 A]", "[시너지 B]"],
  rank: 3,
  avgPlacement: 3.42,
  top4Rate: 61,
  winRate: 14,
  games: 120,
};

// 자주 쓰인 최종 기물 (등장 비율 높은 순)
const UNITS = [];
for (let i = 1; i <= 9; i++) {
  UNITS.push({
    id: `u${i}`,
    name: `[기물 이름${i}]`,
    cost: (i % 5) + 1,
    star: i <= 2 ? 3 : 2,           // 많이 간 별 개수
    rate: 98 - i * 6,               // 등장 비율 %
    items: i <= 4 ? ["아이템1", "아이템2", "아이템3"] : [],   // 추천 아이템 (없으면 빈 배열)
  });
}

// 기물 정보 (핵심 기물 8개의 스킬)
const SKILLS = UNITS.slice(0, 8).map((u) => ({
  ...u,
  traits: ["[시너지 A]", "[시너지 B]"],
  skillName: "[스킬 이름]",
  mana: "[00]/[00]",
  desc: "대상에게 [000/000/000]의 마법 피해를 입히고, 주변 적에게 [00/00/00]% 만큼 [효과]를 줍니다.",
}));

function MetaDetail() {
  const { id } = useParams();        // 주소의 /recommend/detail/{id} 값
  const navigate = useNavigate();

  return (
    <>
      {/* 이전 화면(메인·추천 목록·메타 순위 중 온 곳)으로 */}
      <button type="button" className="back-btn" onClick={() => navigate(-1)}>‹ 목록으로</button>

      {/* ===== 덱 요약 ===== */}
      <section className="card detail-head">
        <div className="detail-title">
          <span className="sub">시즌 [00] · 패치 [00.00] · 메타 번호 {id}</span>
          <h1>{META.metaName}</h1>
          <div className="tabs">
            {META.traits.map((t) => <span key={t} className="chip">{t}</span>)}
          </div>
        </div>
        <span className="chip rank-chip big">♛ 메타 순위 {META.rank}위</span>

        <div className="detail-stats">
          <div><span className="sub">평균 등수</span><b>{META.avgPlacement}</b></div>
          <div><span className="sub">순방률 (4등 이내)</span><b>{META.top4Rate}%</b></div>
          <div><span className="sub">1등 비율</span><b>{META.winRate}%</b></div>
          <div><span className="sub">판 수</span><b>{META.games}</b></div>
        </div>
      </section>

      {/* ===== 자주 쓰인 최종 기물 ===== */}
      <section className="card detail-section">
        <div className="detail-section-head">
          <h2>자주 쓰인 최종 기물</h2>
          <span className="sub">등장 비율 높은 순</span>
        </div>

        <div className="detail-units">
          {UNITS.map((u) => (
            <div key={u.id} className="detail-unit">
              <span className={`unit big cost${u.cost}`}></span>
              <b>{u.name}</b>
              <span className="star">{"★".repeat(u.star)}</span>
              <span className="sub">등장 {u.rate}%</span>
              <div className="items">
                {u.items.map((item) => <span key={item} className="item" title={item}></span>)}
              </div>
            </div>
          ))}
        </div>
        <p className="sub note">※ ★ = 많이 간 별 개수 · 작은 사각형 = 그 기물에 많이 낀 아이템 3개</p>
      </section>

      {/* ===== 기물 정보 ===== */}
      <section className="card detail-section">
        <div className="detail-section-head">
          <h2>기물 정보</h2>
          <span className="sub">이 메타의 핵심 기물 8개 · 스킬과 별 개수별 수치</span>
        </div>

        <div className="skill-list">
          {SKILLS.map((u) => (
            <div key={u.id} className="skill-card">
              <span className={`unit cost${u.cost}`}></span>
              <div>
                <div className="skill-top">
                  <b>{u.name}</b>
                  <span className="chip">{u.cost}코스트</span>
                  {u.traits.map((t) => <span key={t} className="chip">{t}</span>)}
                </div>
                <p className="skill-name">스킬 <b>{u.skillName}</b> · 마나 {u.mana}</p>
                <p className="sub">{u.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="sub note">※ [000/000/000] = 1성/2성/3성 수치</p>
      </section>

      <div className="detail-bottom">
        <button type="button" className="btn" onClick={() => navigate(-1)}>목록으로</button>
        <Link to="/" className="btn btn-primary">다른 기물로 다시 추천받기</Link>
      </div>
    </>
  );
}
export default MetaDetail;