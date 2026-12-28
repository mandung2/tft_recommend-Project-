import { useState } from "react";
import { Link, useNavigate } from "react-router";
import "../css/auth.css";

function Join() {
  const navigate = useNavigate();

  const [loginId, setLoginId] = useState("");
  const [loginPw, setLoginPw] = useState("");
  const [pwCheck, setPwCheck] = useState("");
  const [nickname, setNickname] = useState("");
  const [idMsg, setIdMsg] = useState("");        // 중복 확인 결과 메시지
  const [idOk, setIdOk] = useState(false);       // 중복 확인 통과했는지

  // 아이디를 바꾸면 중복 확인을 다시 해야 함
  const changeId = (e) => {
    setLoginId(e.target.value);
    setIdOk(false);
    setIdMsg("");
  };

  // 아이디 중복 확인
  const checkId = () => {
    if (loginId.length < 4 || loginId.length > 20) {
      setIdOk(false);
      setIdMsg("아이디는 4~20자로 입력해 주세요");
      return;
    }
    fetch(`/api/member/check?loginId=${loginId}`)
      .then((res) => res.json())
      .then((ok) => {
        setIdOk(ok);
        setIdMsg(ok ? "사용할 수 있는 아이디입니다" : "이미 사용 중인 아이디입니다");
      });
  };

  // 회원가입
  const join = (e) => {
    e.preventDefault();

    if (!idOk) {
      alert("아이디 중복 확인을 해 주세요");
      return;
    }
    if (loginPw === "" || nickname === "") {
      alert("비밀번호와 닉네임을 입력해 주세요");
      return;
    }
    if (loginPw !== pwCheck) {
      alert("비밀번호가 일치하지 않습니다");
      return;
    }

    fetch("/api/member/join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        memberLoginid: loginId,     // MemberDTO 필드 이름과 똑같이
        memberPwd: loginPw,
        memberName: nickname,
      }),
    })
      .then((res) => res.json())
      .then((ok) => {
        if (ok) {
          alert("회원가입이 완료되었습니다. 로그인해 주세요!");
          navigate("/member/login");
        } else {
          alert("이미 사용 중인 아이디입니다");
          setIdOk(false);
        }
      });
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
              onChange={changeId} placeholder="영문, 숫자 4~20자" />
            <button type="button" className="btn" onClick={checkId}>중복 확인</button>
          </div>
          {idMsg && <p className={idOk ? "msg-good" : "msg-bad"}>{idMsg}</p>}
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