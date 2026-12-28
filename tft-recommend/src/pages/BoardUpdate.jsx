import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import "../css/board.css";

function BoardUpdate() {
  const { id } = useParams();                               // 주소의 /board/update/{id}
  const navigate = useNavigate();

  const [loaded, setLoaded] = useState(false);              // 원래 글을 다 불러왔는지
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [oldPhotos, setOldPhotos] = useState([]);           // 원래 있던 사진 (남길 것)
  const [deleteIds, setDeleteIds] = useState([]);           // 지울 사진 번호
  const [files, setFiles] = useState([]);                   // 새로 추가한 사진

  // 들어올 때 : 내가 쓴 글인지 확인 → 원래 제목·내용·사진 채우기
  useEffect(() => {
    fetch("/api/member/me")
      .then((res) => res.json())
      .then((me) => {
        fetch("/api/board/edit/" + id)
          .then((res) => res.json())
          .then((board) => {
            if (!me.login || me.memberId !== board.memberId) {
              alert("작성자만 수정할 수 있습니다");
              navigate(`/board/detail/${id}`);
              return;
            }
            setTitle(board.boardTitle);
            setContent(board.boardContent);
            setOldPhotos(board.photos);
            setLoaded(true);
          });
      });
  }, [id]);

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

  // 수정 완료 : FormData 에 제목·내용·새 사진·지울 사진 번호를 담아 보내기
  const update = (e) => {
    e.preventDefault();
    if (title.trim() === "" || content.trim() === "") {
      alert("제목과 내용을 입력해 주세요");
      return;
    }

    const formData = new FormData();
    formData.append("boardTitle", title);
    formData.append("boardContent", content);
    files.forEach((file) => formData.append("files", file));                 // 새 사진들
    deleteIds.forEach((photoId) => formData.append("deletePhotoIds", photoId)); // 지울 사진 번호들

    fetch("/api/board/update/" + id, {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.boardId) {
          navigate(`/board/detail/${id}`);    // 수정한 글로
        } else {
          alert(data.message);
        }
      });
  };

  if (!loaded) {
    return <p className="sub">불러오는 중…</p>;
  }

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
                <img src={"/api/upload/" + p.photoName} alt="원래 사진" />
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