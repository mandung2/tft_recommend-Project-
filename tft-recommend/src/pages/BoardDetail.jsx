import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import "../css/board.css";

// 관리자 회원 번호 (뱃지 표시용. 권한 확인은 서버에서 함)
const ADMIN_MEMBER_ID = 21;

function BoardDetail() {
  const { id } = useParams();                       // 주소의 /board/detail/{id}
  const [board, setBoard] = useState(null);         // 게시글
  const [me, setMe] = useState({ login: false });   // 로그인한 사람
  const [comments, setComments] = useState([]);     // 댓글 (다음 단계에서 연결)
  const [content, setContent] = useState("");       // 댓글 입력칸
  const navigate = useNavigate();
  
  
  // 댓글 불러오기
  const loadComments = () => {
    fetch("/api/comment/list/" + id)
      .then((res) => res.json())
      .then((data) => setComments(data));
  };

  useEffect(() => {
    loadComments();
  }, [id]);

  // 글 삭제
  const deleteBoard = () => {
    if (!confirm("정말 삭제할까요? 사진과 댓글도 함께 지워져요")) return;

    fetch("/api/board/delete/" + id, { method: "POST" })
      .then((res) => res.json())
      .then((ok) => {
        if (ok) {
          alert("삭제되었습니다");
          navigate("/board");
        } else {
          alert("삭제할 수 없습니다");
        }
      });
  };

  // 게시글 불러오기 (조회수 +1)
  useEffect(() => {
    fetch("/api/board/detail/" + id)
      .then((res) => res.json())
      .then((data) => setBoard(data));
  }, [id]);

  // 로그인한 사람 (수정·삭제 버튼, 댓글 입력칸 보여 줄지)
  useEffect(() => {
    fetch("/api/member/me")
      .then((res) => res.json())
      .then((data) => setMe(data));
  }, []);

  // 댓글 등록·삭제 : 다음 단계에서 Spring 과 연결
    // 댓글 등록
  const addComment = () => {
    if (content.trim() === "") return;

    fetch("/api/comment/write", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ boardId: Number(id), commentContent: content }),
    })
      .then((res) => res.json())
      .then((ok) => {
        if (ok) {
          setContent("");
          loadComments();         // 목록 다시 불러오기
        } else {
          alert("로그인이 필요합니다");
        }
      });
  };

  // 댓글 삭제
  const deleteComment = (commentId) => {
    if (!confirm("댓글을 삭제할까요?")) return;

    fetch("/api/comment/delete/" + commentId, { method: "POST" })
      .then((res) => res.json())
      .then((ok) => {
        if (ok) loadComments();
        else alert("삭제할 수 없습니다");
      });
  };

  // 날짜 보기 좋게
  const formatDate = (date) => new Date(date).toLocaleString("ko-KR");

  // 아직 불러오는 중
  if (board === null) {
    return <p className="sub">불러오는 중…</p>;
  }

  // 작성자 본인이거나 관리자면 수정·삭제 버튼을 보여 준다
  const canEdit = me.login && (me.memberId === board.memberId || me.admin);

  return (
    <div className="board-narrow">
      <Link to="/board" className="back">‹ 목록으로</Link>

      {/* ===== 게시글 ===== */}
      <article className="card post">
        <div className="post-head">
          <h1>{board.boardTitle}</h1>
          <div className="post-info">
           <span className="sub">
  {board.memberName}
  {board.memberId === ADMIN_MEMBER_ID && <span className="admin-badge">관리자</span>}
  {" · "}{formatDate(board.boardDate)} · 조회 {board.boardHit}
</span>
            {canEdit && (
            <div className="post-btns">
            {me.memberId === board.memberId && <Link to={`/board/update/${id}`} className="btn">수정</Link>}
            <button type="button" className="btn" onClick={deleteBoard}>삭제</button>
             </div>
              )}
          </div>
        </div>

        <p className="post-content">{board.boardContent}</p>

        {board.photos.map((photo) => (
          <div key={photo.photoId} className="post-photo">
            <img src={"/api/upload/" + photo.photoName} alt="첨부 사진" />
          </div>
        ))}
      </article>

      {/* ===== 댓글 ===== */}
      <section className="card comments">
        <h2>댓글 {comments.length}</h2>

        {me.login ? (
          <div className="comment-write">
            <input className="input" value={content}
              onChange={(e) => setContent(e.target.value)} placeholder="댓글을 입력하세요" />
            <button type="button" className="btn btn-primary" onClick={addComment}>등록</button>
          </div>
        ) : (
          <Link to="/member/login" className="comment-login">로그인하고 댓글 쓰기 ›</Link>
        )}

        {comments.map((c) => (
          <div key={c.commentId} className="comment">
            <span className="comment-profile"></span>
            <div className="comment-body">
               <div>
                <b>{c.memberName}</b>
                {c.memberId === ADMIN_MEMBER_ID && <span className="admin-badge">관리자</span>}
                <span className="sub"> · {formatDate(c.commentDate)}</span>
              </div>
              <p>{c.commentContent}</p>
            </div>
            {me.login && (me.memberId === c.memberId || me.admin) && (
              <button type="button" className="btn btn-small" onClick={() => deleteComment(c.commentId)}>삭제</button>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
export default BoardDetail;