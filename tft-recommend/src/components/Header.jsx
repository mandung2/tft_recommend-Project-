import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router";

function Header() {
  const [me, setMe] = useState({ login: false });     // 로그인 상태

  // 처음 한 번 : 로그인했는지 물어보기
  useEffect(() => {
    fetch("/api/member/me")
      .then((res) => res.json())
      .then((data) => setMe(data));
  }, []);

  // 로그아웃
  const logout = () => {
    fetch("/api/member/logout", { method: "POST" })
      .then(() => {
        window.location.href = "/";   // 홈으로 + 새로 불러오기
      });
  };

  return (
    <header>
      <Link to="/" className="logo">TFT 덱 추천기 ✦</Link>

      <nav>
        <NavLink to="/" end>홈</NavLink>
        <NavLink to="/recommend/forme">덱 추천</NavLink>
        <NavLink to="/recommend/rank">메타 순위</NavLink>
        <NavLink to="/board">게시판</NavLink>
        {me.admin && <NavLink to="/admin">관리자</NavLink>}
      </nav>

      <div className="header-right">
        <span className="chip">● 패치 19.2b</span>
        {me.login ? (
          <>
            <span className="sub"><b>{me.memberName}</b>님</span>
            <button type="button" className="btn" onClick={logout}>로그아웃</button>
          </>
        ) : (
          <>
            <Link to="/member/login" className="btn">로그인</Link>
            <Link to="/member/join" className="btn btn-primary">회원가입</Link>
          </>
        )}
      </div>
    </header>
  );
}
export default Header;