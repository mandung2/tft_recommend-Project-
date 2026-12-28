import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";
import "../css/admin.css";


function Admin() {
  const [collecting, setCollecting] = useState(false);   // 수집 중인지
  const [index, setIndex] = useState(0);                  // 몇 번째 랭커까지 했는지
  const [total, setTotal] = useState(0);                  // 전체 랭커 수
  const [saved, setSaved] = useState(0);                  // 이번에 저장한 게임 수
  const [message, setMessage] = useState("");
  const stopRef = useRef(false);                          // 멈추기 눌렀는지
  const [status, setStatus] = useState({ gameCount: 0, patch: "-", lastCollected: null });
  const [isAdmin, setIsAdmin] = useState(null);   // null = 확인 중, true/false

  // 수집 현황 불러오기
  const loadStatus = () => {
    fetch("/api/admin/status")
      .then((res) => res.json())
      .then((data) => setStatus(data));
  };

  // 화면 처음 열릴 때 : 관리자인지 확인 → 맞으면 수집 현황
  useEffect(() => {
    fetch("/api/member/me")
      .then((res) => res.json())
      .then((data) => {
        setIsAdmin(data.admin === true);
        if (data.admin === true) loadStatus();
      });
  }, []);

  // 랭커 1명 수집 → 끝나면 다음 랭커
  const collectNext = () => {
    fetch("/api/admin/collect/next", { method: "POST" })
      .then((res) => res.json())
      .then((data) => {
        setIndex(data.index);
        setTotal(data.total);
        setSaved((prev) => prev + data.saved);

        if (data.limited) {
          setCollecting(false);
          setMessage("라이엇 호출 제한에 걸렸어요. 2분 뒤 [수집 시작]을 다시 눌러 주세요.");
          loadStatus();
          return;
        }
        if (data.done) {
          setCollecting(false);
          setMessage("수집 완료!");
          loadStatus();
          return;
        }
        if (stopRef.current) {
          setCollecting(false);
          setMessage("수집을 멈췄어요. 다시 누르면 이어서 해요.");
          loadStatus();
          return;
        }
        collectNext();   // 다음 랭커
      })
      .catch(() => {
        setCollecting(false);
        setMessage("오류가 났어요. 서버 콘솔을 확인해 주세요.");
        loadStatus();
      });


  };

  const startCollect = () => {
    stopRef.current = false;
    setCollecting(true);
    setMessage("");
    collectNext();
  };

  const stopCollect = () => {
    stopRef.current = true;
    setMessage("지금 랭커까지만 하고 멈출게요...");
  };

  const percent = total === 0 ? 0 : Math.floor((index * 100) / total);

    // 확인 중
  if (isAdmin === null) {
    return <p className="sub">확인 중…</p>;
  }

  // 관리자가 아닐 때
  if (!isAdmin) {
    return (
      <div className="page-title">
        <h1>관리자 페이지</h1>
        <p className="sub">관리자만 들어올 수 있는 페이지예요</p>
        <Link to="/" className="btn btn-primary">홈으로</Link>
      </div>
    );
  }

  return (
    <>
      <div className="page-title">
        <h1>관리자 페이지</h1>
        <p className="sub">라이엇 API로 상위 랭커 게임 데이터를 모아요</p>
      </div>

      {/* ===== 수집 현황 ===== */}
      <section className="card admin-section">
        <h2>수집 현황</h2>
        <div className="admin-stats">
          <div><span className="sub">저장된 게임 수</span><b>{status.gameCount.toLocaleString()}판</b></div>
          <div><span className="sub">현재 패치</span><b>{status.patch}</b></div>
          <div><span className="sub">마지막 수집</span><b>{status.lastCollected || "-"}</b></div>
        </div>
      </section>

      {/* ===== 데이터 수집 ===== */}
      <section className="card admin-section">
        <h2>데이터 수집</h2>

        <div className="admin-btns">
          <button className="btn-primary" onClick={startCollect} disabled={collecting}>수집 시작</button>
          <button onClick={stopCollect} disabled={!collecting}>수집 멈추기</button>
          <span className="sub">시작하면 챌린저 전체 랭커의 새 게임을 모아요</span>
        </div>

        {/* 진행 상황 (수집 중이거나 한 번이라도 돌렸으면 보여 줌) */}
        {total > 0 && (
          <div className="progress-box">
            <div className="progress-top">
              <b>{collecting ? "수집 중…" : "대기 중"}</b>
              <b className="percent">{percent}%</b>
            </div>
            <div className="progress-bar">
              <div style={{ width: `${percent}%` }}></div>
            </div>
            <div className="progress-bottom">
              <span>{index} / {total}명</span>
              <span>새 게임 {saved}판 저장</span>
            </div>
          </div>
        )}

        {message && <p className="admin-msg">{message}</p>}

        <p className="sub note">
          ※ 랭커 1명씩 반복 요청 · 수집 중에는 이 창을 켜 두기 · 멈추면 지금 랭커까지 끝내고 멈춤 · 개발용 키는 매일 새로 받아 넣기
        </p>
      </section>
    </>
  );
}

export default Admin;