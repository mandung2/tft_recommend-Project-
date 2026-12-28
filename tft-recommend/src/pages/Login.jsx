import { useState } from "react";
import { Link } from "react-router";
import "../css/auth.css";

function Login() {
  const [loginId, setLoginId] = useState("");
  const [loginPw, setLoginPw] = useState("");
  const [error, setError] = useState("");

  const login = (e) => {
    e.preventDefault();               // 폼 제출 시 페이지 새로고침 막기

    if (loginId === "" || loginPw === "") {
      setError("아이디와 비밀번호를 입력해 주세요");
      return;
    }

    fetch("/api/member/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        memberLoginid: loginId,       // MemberDTO 필드 이름과 똑같이
        memberPwd: loginPw,
      }),
    })
      .then((res) => res.json())
      .then((ok) => {
        if (ok) {
          window.location.href = "/";  // 홈으로 + 새로 불러오기 (헤더가 로그인 상태를 다시 확인)
        } else {
          setError("아이디 또는 비밀번호가 맞지 않습니다");
        }
      });
  };

  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={login}>
        <img src="/images/mascot.png" alt="" className="auth-mascot" />
        <h1>로그인</h1>
        <p className="sub">로그인하고 게시판에 글을 써 보세요</p>

        <label className="field">
          <span className="sub">아이디</span>
          <input className="input" type="text" value={loginId}
            onChange={(e) => setLoginId(e.target.value)} placeholder="아이디" />
        </label>

        <label className="field">
          <span className="sub">비밀번호</span>
          <input className="input" type="password" value={loginPw}
            onChange={(e) => setLoginPw(e.target.value)} placeholder="비밀번호" />
        </label>

        {error && <p className="msg-bad">{error}</p>}

        <button type="submit" className="btn btn-primary btn-full">로그인</button>

        <p className="auth-link">
          아직 회원이 아니신가요? <Link to="/member/join">회원가입</Link>
        </p>
      </form>
    </div>
  );
}
export default Login;