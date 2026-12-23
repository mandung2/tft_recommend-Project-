import { useState } from "react";
import { Link, useParams } from "react-router";
import "../css/board.css";

// ===== 화면 확인용 가짜 데이터 (나중에 Spring API로 바꿈) =====
// 로그인한 회원 (null로 바꾸면 비회원 화면을 볼 수 있음)
const loginMember = { memberId: 1, memberName: "[내 닉네임]", admin: false };

const BOARD = {
  boardTitle: "[게시글 제목] 이번 패치 4코 리롤 후기",
  memberId: 1,
  memberName: "[내 닉네임]",
  boardDate: "2026.12.22",
  boardHit: 12,
  boardContent: "[본문 내용]\n여러 줄로 쓴 글도\n줄바꿈이 그대로 보여요.",
  photos: ["사진1"],      // BOARD_PHOTO에서 가져온 사진 이름들 (없으면 빈 배열)
};

const COMMENTS = [
  { commentId: 1, memberId: 2, memberName: "[닉네임]", commentDate: "2026.12.22 18:20", commentContent: "[댓글 내용]" },
  { commentId: 2, memberId: 1, memberName: "[내 닉네임]", commentDate: "2026.12.22 18:25", commentContent: "[내가 쓴 댓글]" },
];

function BoardDetail() {
  const { id } = useParams();                       // 주소의 /board/detail/{id}
  const [comments, setComments] = useState(COMMENTS);
  const [content, setContent] = useState("");       // 댓글 입력칸

  // 작성자 본인이거나 관리자면 수정·삭제 버튼을 보여 준다
  const canEdit = loginMember && (loginMember.memberId === BOARD.memberId || loginMember.admin);

  // 댓글 등록 (나중에 POST /api/comment 로 바꿈)
  const addComment = () => {
    if (content.trim() === "") return;
    const newComment = {
      commentId: Date.now(),
      memberId: loginMember.memberId,
      memberName: loginMember.memberName,
      commentDate: "방금",
      commentContent: content,
    };
    setComments([...comments, newComment]);
    setContent("");
  };

  // 댓글 삭제 (나중에 DELETE 요청으로 바꿈)
  const deleteComment = (commentId) => {
    setComments(comments.filter((c) => c.commentId !== commentId));
  };

  return (
    <div className="board-narrow">
      <Link to="/board" className="back">‹ 목록으로</Link>

      {/* ===== 게시글 ===== */}
      <article className="card post">
        <div className="post-head">
          <h1>{BOARD.boardTitle}</h1>
          <div className="post-info">
            <span className="sub">{BOARD.memberName} · {BOARD.boardDate} · 조회 {BOARD.boardHit} · 글 번호 {id}</span>
            {canEdit && (
              <div className="post-btns">
                <Link to={`/board/update/${id}`} className="btn">수정</Link>
                <button type="button" className="btn">삭제</button>
              </div>
            )}
          </div>
        </div>

        <p className="post-content">{BOARD.boardContent}</p>

        {BOARD.photos.map((photo) => (
          <div key={photo} className="post-photo">[첨부 사진: {photo}]</div>
        ))}
      </article>

      {/* ===== 댓글 ===== */}
      <section className="card comments">
        <h2>댓글 {comments.length}</h2>

        {loginMember ? (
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
                <span className="sub"> · {c.commentDate}</span>
              </div>
              <p>{c.commentContent}</p>
            </div>
            {loginMember && loginMember.memberId === c.memberId && (
              <button type="button" className="btn btn-small" onClick={() => deleteComment(c.commentId)}>삭제</button>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
export default BoardDetail;