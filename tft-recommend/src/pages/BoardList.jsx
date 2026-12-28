import { useState, useEffect } from "react";
import { Link } from "react-router";
import "../css/board.css";

// 관리자 회원 번호 (뱃지 표시용. 권한 확인은 서버에서 함)
const ADMIN_MEMBER_ID = 21;

function BoardList() {
  const [keyword, setKeyword] = useState("");     // 검색칸에 친 글자
  const [search, setSearch] = useState("");       // [검색]을 눌렀을 때 확정된 검색어
  const [page, setPage] = useState(1);            // 지금 페이지
  const [list, setList] = useState([]);           // 이번 페이지 글 10개
  const [total, setTotal] = useState(0);          // 전체 글 수
  const [totalPage, setTotalPage] = useState(1);  // 전체 페이지 수

  // 페이지나 검색어가 바뀔 때마다 서버에서 다시 가져오기
  useEffect(() => {
    fetch(`/api/board/list?page=${page}&keyword=${search}`)
      .then((res) => res.json())
      .then((data) => {
        setList(data.list);
        setTotal(data.total);
        setTotalPage(Math.max(1, data.totalPage));   // 글이 0개여도 1페이지는 보이게
      });
  }, [page, search]);

  const pages = [];
  for (let i = 1; i <= totalPage; i++) pages.push(i);

  const doSearch = (e) => {
    e.preventDefault();
    setSearch(keyword);
    setPage(1);          // 검색하면 1페이지부터
  };

  // 날짜 보기 좋게 : 2026. 12. 28.
  const formatDate = (date) => new Date(date).toLocaleDateString("ko-KR");

  return (
    <>
      <div className="board-top">
        <div>
          <h1>자유게시판</h1>
          <p className="sub">롤체 이야기, 덱 사진 자유롭게 나눠요 · 총 {total}개</p>
        </div>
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

        {list.length === 0 && (
          <p className="board-empty">{search ? "검색 결과가 없어요" : "아직 글이 없어요"}</p>
        )}

        {list.map((b) => (
          <div key={b.boardId} className="board-row">
            <span className="sub">{b.boardId}</span>
            <Link to={`/board/detail/${b.boardId}`} className="board-title">{b.boardTitle}</Link>
           <span>
  {b.memberName}
  {b.memberId === ADMIN_MEMBER_ID && <span className="admin-badge">관리자</span>}
</span>
            <span className="sub">{formatDate(b.boardDate)}</span>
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