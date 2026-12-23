import { useState } from "react";
import { Link, useParams } from "react-router";
import "../css/board.css";

// ===== 화면 확인용 가짜 데이터 (나중에 GET /api/board/{id} 로 받아 옴) =====
const BOARD = {
  boardTitle: "[원래 제목] 이번 패치 4코 리롤 후기",
  boardContent: "[원래 내용]",
  photos: [
    { photoId: 1, photoName: "사진1.png" },
    { photoId: 2, photoName: "사진2.png" },
  ],
};

function BoardUpdate() {
  const { id } = useParams();                               // 주소의 /board/update/{id}
  const [title, setTitle] = useState(BOARD.boardTitle);     // 원래 제목으로 채워 둠
  const [content, setContent] = useState(BOARD.boardContent);
  const [oldPhotos, setOldPhotos] = useState(BOARD.photos); // 원래 있던 사진 (남길 것)
  const [deleteIds, setDeleteIds] = useState([]);           // 지울 사진 번호
  const [files, setFiles] = useState([]);                   // 새로 추가한 사진

  const total = oldPhotos.length + files.length;            // 지금 사진 수 (최대 10장)

  // 원래 사진 X → 화면에서 빼고, 지울 번호 목록에 담아 둔다
  const removeOld = (photoId) => {
    setOldPhotos(oldPhotos.filter((p) => p.photoId !== photoId));
    setDeleteIds([...deleteIds, photoId]);
  };

  // 새 사진 고르기 (원래 사진 + 새 사진 합쳐서 10장까지)
  const pickFiles = (e) => {
    const picked = [...e.target.files];
    setFiles([...files, ...picked].slice(0, 10 - oldPhotos.length));
    e.target.value = "";
  };

  const removeNew = (index) => {
    setFiles(files.filter((f, i) => i !== index));
  };

  const update = (e) => {
    e.preventDefault();
    if (title.trim() === "" || content.trim() === "") return;
    // 기능 연결은 나중에:
    // FormData에 title, content, deleteIds, files를 담아 PUT /api/board/{id} → 성공하면 상세 화면으로
  };

  return (
    <div className="board-narrow">
      <Link to={`/board/detail/${id}`} className="back">‹ 게시글로 돌아가기</Link>

      <form className="card write-form" onSubmit={update}>
        <div>
          <h1>게시글 수정</h1>
          <p className="sub">원래 제목·내용·사진이 채워진 상태로 열려요</p>
        </div>

        <label className="field">
          <span className="sub">제목</span>
          <input className="input" type="text" value={title}
            onChange={(e) => setTitle(e.target.value)} />
        </label>

        <label className="field">
          <span className="sub">내용</span>
          <textarea className="input" value={content}
            onChange={(e) => setContent(e.target.value)} />
        </label>

        <div className="field">
          <span className="sub">사진 (✕ 누르면 삭제, 추가하면 뒤에 붙음, 그대로 두면 유지) · {total}/10</span>
          <div className="photo-box">
            {/* 원래 있던 사진 */}
            {oldPhotos.map((p) => (
              <div key={p.photoId} className="photo-preview">
                {/* 나중에: <img src={`/upload/${p.photoName}`} /> */}
                <div className="photo-old">{p.photoName}</div>
                <button type="button" onClick={() => removeOld(p.photoId)}>✕</button>
              </div>
            ))}

            {/* 새로 추가한 사진 */}
            {files.map((file, i) => (
              <div key={i} className="photo-preview">
                <img src={URL.createObjectURL(file)} alt={file.name} />
                <button type="button" onClick={() => removeNew(i)}>✕</button>
                <span className="photo-new">NEW</span>
              </div>
            ))}

            {total < 10 && (
              <label className="photo-add">
                📷<span>사진 추가</span>
                <input type="file" accept="image/*" multiple onChange={pickFiles} hidden />
              </label>
            )}
          </div>
        </div>

        <div className="write-btns">
          <Link to={`/board/detail/${id}`} className="btn">취소</Link>
          <button type="submit" className="btn btn-primary">수정 완료</button>
        </div>
      </form>
    </div>
  );
}
export default BoardUpdate;