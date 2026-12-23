import { Link, NavLink } from "react-router";

function Header() {
  return (
    <header>
      <Link to="/" className="logo">TFT 덱 추천기 ✦</Link>

      <nav>
        <NavLink to="/" end>홈</NavLink>
        <NavLink to="/recommend/forme">덱 추천</NavLink>
        <NavLink to="/recommend/rank">메타 순위</NavLink>
        <NavLink to="/board">게시판</NavLink>
      </nav>

      <div className="header-right">
        <span className="chip">● 패치 [00.00]</span>
        <Link to="/member/login" className="btn">로그인</Link>
        <Link to="/member/join" className="btn btn-primary">회원가입</Link>
      </div>
    </header>
  );
}
export default Header;