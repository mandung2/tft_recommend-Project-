package com.example.tftRecommend.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.tftRecommend.dto.BoardDTO;
import com.example.tftRecommend.dto.MemberDTO;
import com.example.tftRecommend.service.BoardService;
import com.example.tftRecommend.service.MemberService;

import jakarta.servlet.http.HttpSession;

@RestController
public class BoardController {
	@Autowired
	private BoardService boardService;
	@Autowired
	private MemberService memberService;
	
	//목록
	@GetMapping("/api/board/list")
	public Map<String, Object> list(
			@RequestParam(value = "page", required = false) Integer page,
			@RequestParam(value = "keyword", required = false) String keyword) {
		if (page == null) page = 1;          // 페이지 번호가 없으면 1페이지
		return boardService.getBoardList(page, keyword);
	}
	
	//상세 
	@GetMapping("/api/board/detail/{boardId}")
	public BoardDTO detail(@PathVariable("boardId")int boardId) {
		return boardService.getBoardDetail(boardId);
	}
	
	//글 등록 
	@PostMapping("/api/board/write")
	public Map<String, Object> write(@RequestParam("boardTitle")String boardTitle,
							@RequestParam("boardContent")String boardContent,
							@RequestParam(value="files", required=false) List<MultipartFile>files,
							HttpSession session){
		Map<String, Object>result = new HashMap<>();
		MemberDTO loginMember = (MemberDTO)session.getAttribute("loginMember");
		if (loginMember==null) {
			result.put("message", "로그인이 필요합니다.");
			return result;
		}
		
		BoardDTO board = new BoardDTO();
		board.setBoardTitle(boardTitle);
		board.setBoardContent(boardContent);
		board.setMemberId(loginMember.getMemberId());
		
		try {
			result.put("boardId", boardService.writeBoard(board, files));
		}catch(IllegalArgumentException e) {
			result.put("message", e.getMessage());
		}
		return result;
	}
	
	//  수정 화면
	@GetMapping("/api/board/edit/{boardId}")
	public BoardDTO edit(@PathVariable("boardId") int boardId) {
		return boardService.getBoardForEdit(boardId);
	}

	//  수정 
	@PostMapping("/api/board/update/{boardId}")
	public Map<String, Object> update(
			@PathVariable("boardId") int boardId,
			@RequestParam("boardTitle") String boardTitle,
			@RequestParam("boardContent") String boardContent,
			@RequestParam(value = "files", required = false) List<MultipartFile> files,
			@RequestParam(value = "deletePhotoIds", required = false) List<Integer> deletePhotoIds,
			HttpSession session) {

		Map<String, Object> result = new HashMap<>();
		MemberDTO loginMember = (MemberDTO) session.getAttribute("loginMember");
		BoardDTO origin = boardService.getBoardForEdit(boardId);

		if (loginMember == null || origin == null || loginMember.getMemberId() != origin.getMemberId()) {
			result.put("message", "작성자만 수정할 수 있습니다");
			return result;
		}

		BoardDTO board = new BoardDTO();
		board.setBoardId(boardId);
		board.setBoardTitle(boardTitle);
		board.setBoardContent(boardContent);

		try {
			boardService.updateBoard(board, deletePhotoIds, files);
			result.put("boardId", boardId);
		} catch (IllegalArgumentException e) {
			result.put("message", e.getMessage());     
		}
		return result;
	}
	
	//삭제 
	
	@PostMapping("/api/board/delete/{boardId}")
	public boolean delete(@PathVariable("boardId") int boardId, HttpSession session) {
		MemberDTO loginMember = (MemberDTO) session.getAttribute("loginMember");
		BoardDTO board = boardService.getBoardForEdit(boardId);
		if(loginMember == null || board==null)
			return false;
		boolean isWriter=loginMember.getMemberId()==board.getMemberId();
		if(!isWriter&&!memberService.isAdmin(loginMember))
			return false;
		boardService.deleteBoard(boardId);
		return true;
	}
		
}

