import { useState } from "react";
import { Link } from "react-router";
import "../css/board.css";

// ===== 화면 확인용 가짜 데이터 (나중에 Spring API로 바꿈) =====
// 이름은 DTO 필드 이름과 맞춰 둠 (boardId, boardTitle, memberName, boardDate, boardHit)
const BOARDS = [];
for (let i = 23; i >= 1; i--) {
  BOARDS.push({
    boardId: i,
    boardTitle: i % 3 === 0 ? `이번 패치 4코 리롤 후기 ${i}` : `[게시글 제목] ${i}`,
    memberName: `[닉네임${i % 5}]`,
    boardDate: "2026.12.22",
    boardHit: i * 3,
  });
}

const PAGE_SIZE = 10;   // 한 페이지에 10개

function BoardList() {
  const [keyword, setKeyword] = useState("");     // 검색칸에 친 글자
  const [search, setSearch] = useState("");       // [검색]을 눌렀을 때 확정된 검색어
  const [page, setPage] = useState(1);            // 지금 페이지

  // 제목에 검색어가 들어간 글만 (나중에는 서버가 LIKE로 걸러서 줌)
  const filtered = BOARDS.filter((b) => b.boardTitle.includes(search));

  // 페이지 계산
  const totalPage = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (page - 1) * PAGE_SIZE;
  const pageList = filtered.slice(start, start + PAGE_SIZE);

  const pages = [];
  for (let i = 1; i <= totalPage; i++) pages.push(i);

  const doSearch = (e) => {
    e.preventDefault();
    setSearch(keyword);
    setPage(1);          // 검색하면 1페이지부터
  };

  return (
    <>
      <div className="board-top">
        <div>
          <h1>자유게시판</h1>
          <p className="sub">롤체 이야기, 덱 사진 자유롭게 나눠요 · 총 {filtered.length}개</p>
        </div>
        {/* 나중에: 로그인 안 했으면 로그인 화면으로 */}
        <Link to="/board/write" className="btn btn-primary">✎ 글쓰기</Link>
      </div>

      {/* 제목 검색 */}
      <form className="card board-search" onSubmit={doSearch}>
        <input className="input" value={keyword}
          onChange={(e) => setKeyword(e.target.value)} placeholder="제목으로 검색" />
        <button type="submit" className="btn btn-primary">검색</button>
      </form>

      {/* 게시글 목록 */}
      <div className="card board-table">
        <div className="board-row board-head">
          <span>번호</span>
          <span>제목</span>
          <span>작성자</span>
          <span>작성일</span>
          <span>조회</span>
        </div>

        {pageList.length === 0 && <p className="board-empty">검색 결과가 없어요</p>}

        {pageList.map((b) => (
          <div key={b.boardId} className="board-row">
            <span className="sub">{b.boardId}</span>
            <Link to={`/board/detail/${b.boardId}`} className="board-title">{b.boardTitle}</Link>
            <span>{b.memberName}</span>
            <span className="sub">{b.boardDate}</span>
            <span className="sub">{b.boardHit}</span>
          </div>
        ))}
      </div>

      {/* 페이지 번호 */}
      <div className="paging">
        <button type="button" className="btn" disabled={page === 1}
          onClick={() => setPage(page - 1)}>‹</button>
        {pages.map((p) => (
          <button key={p} type="button"
            className={p === page ? "btn btn-primary" : "btn"}
            onClick={() => setPage(p)}>
            {p}
          </button>
        ))}
        <button type="button" className="btn" disabled={page === totalPage}
          onClick={() => setPage(page + 1)}>›</button>
      </div>
    </>
  );
}
export default BoardList;