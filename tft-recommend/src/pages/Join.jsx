import { useState } from "react";
import { Link } from "react-router";
import "../css/auth.css";  

function Join() {
  const [loginId, setLoginId] = useState("");
  const [loginPw, setLoginPw] = useState("");
  const [pwCheck, setPwCheck] = useState("");
  const [nickname, setNickname] = useState("");
  const [idMsg, setIdMsg] = useState("");      // 중복 확인 결과 메시지

  const checkId = () => {
    // 기능 연결은 나중에 (아이디 중복 확인 fetch)
    setIdMsg("사용할 수 있는 아이디입니다");      // 화면 확인용
  };

  const join = (e) => {
    e.preventDefault();
    // 기능 연결은 나중에 (POST /api/member/join → 로그인 화면으로 이동)
  };

  return (
    <div className="auth-wrap">
      <form className="card auth-card" onSubmit={join}>
        <img src="/images/mascot.png" alt="" className="auth-mascot" />
        <h1>회원가입</h1>
        <p className="sub">가입하고 게시판에 글을 써 보세요</p>

        <div className="field">
          <span className="sub">아이디</span>
          <div className="input-row">
            <input className="input" type="text" value={loginId}
              onChange={(e) => setLoginId(e.target.value)} placeholder="영문, 숫자 4~20자" />
            <button type="button" className="btn" onClick={checkId}>중복 확인</button>
          </div>
          {idMsg && <p className="msg-good">{idMsg}</p>}
        </div>

        <label className="field">
          <span className="sub">비밀번호</span>
          <input className="input" type="password" value={loginPw}
            onChange={(e) => setLoginPw(e.target.value)} placeholder="비밀번호" />
        </label>

        <label className="field">
          <span className="sub">비밀번호 확인</span>
          <input className="input" type="password" value={pwCheck}
            onChange={(e) => setPwCheck(e.target.value)} placeholder="비밀번호 다시 입력" />
          {pwCheck && loginPw !== pwCheck && <p className="msg-bad">비밀번호가 일치하지 않습니다</p>}
        </label>

        <label className="field">
          <span className="sub">닉네임</span>
          <input className="input" type="text" value={nickname}
            onChange={(e) => setNickname(e.target.value)} placeholder="게시판에 표시될 이름" />
        </label>

        <button type="submit" className="btn btn-primary btn-full">가입하기</button>

        <p className="auth-link">
          이미 회원이신가요? <Link to="/member/login">로그인</Link>
        </p>
      </form>
    </div>
  );
}
export default Join;