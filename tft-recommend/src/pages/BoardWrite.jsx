import { useState } from "react";
import { useNavigate } from "react-router";
import "../css/board.css";

function BoardWrite() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [files, setFiles] = useState([]);     // 고른 사진 파일들 (최대 10장)

  // 사진 고르기: 원래 고른 사진 뒤에 새로 고른 사진을 붙인다
  const pickFiles = (e) => {
    const picked = [...e.target.files];
    setFiles([...files, ...picked].slice(0, 10));   // 10장까지만
    e.target.value = "";                            // 같은 사진을 다시 골라도 동작하게 비워 둠
  };

  // 미리보기에서 X 누르면 그 사진만 빼기
  const removeFile = (index) => {
    setFiles(files.filter((f, i) => i !== index));
  };

  const write = (e) => {
    e.preventDefault();
    if (title.trim() === "" || content.trim() === "") return;
    // 기능 연결은 나중에:
    // FormData에 title, content, files를 담아 POST /api/board → 성공하면 상세 화면으로
  };

  return (
    <div className="board-narrow">
      <form className="card write-form" onSubmit={write}>
        <div>
          <h1>글쓰기</h1>
          <p className="sub">롤체 이야기, 덱 사진을 자유롭게 올려요</p>
        </div>

        <label className="field">
          <span className="sub">제목</span>
          <input className="input" type="text" value={title}
            onChange={(e) => setTitle(e.target.value)} placeholder="제목을 입력하세요" />
        </label>

        <label className="field">
          <span className="sub">내용</span>
          <textarea className="input" value={content}
            onChange={(e) => setContent(e.target.value)} placeholder="롤체 이야기를 자유롭게 써 주세요" />
        </label>

        <div className="field">
          <span className="sub">사진 첨부 (선택, 최대 10장) · {files.length}/10</span>
          <div className="photo-box">
            {files.map((file, i) => (
              <div key={i} className="photo-preview">
                {/* URL.createObjectURL : 내 컴퓨터의 파일을 화면에 미리 보여 주는 임시 주소 */}
                <img src={URL.createObjectURL(file)} alt={file.name} />
                <button type="button" onClick={() => removeFile(i)}>✕</button>
              </div>
            ))}
            {files.length < 10 && (
              <label className="photo-add">
                📷<span>사진 추가</span>
                <input type="file" accept="image/*" multiple onChange={pickFiles} hidden />
              </label>
            )}
          </div>
        </div>

        <div className="write-btns">
          <button type="button" className="btn" onClick={() => navigate(-1)}>취소</button>
          <button type="submit" className="btn btn-primary">등록</button>
        </div>
      </form>
    </div>
  );
}
export default BoardWrite;