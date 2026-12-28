package com.example.tftRecommend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.tftRecommend.dto.BoardCommentDTO;
import com.example.tftRecommend.dto.MemberDTO;
import com.example.tftRecommend.service.CommentService;
import com.example.tftRecommend.service.MemberService;

import jakarta.servlet.http.HttpSession;

@RestController
public class CommentController {
	@Autowired
	private CommentService commentService;
	@Autowired
	private MemberService memberService;
	
	@GetMapping("/api/comment/list/{boardId}")
	public List<BoardCommentDTO> list(@PathVariable("boardId")int boardId){
		return commentService.getComments(boardId);
	}
	//작성
	@PostMapping("/api/comment/write")
	public boolean write(@RequestBody BoardCommentDTO comment, HttpSession session) {
		MemberDTO loginMember =(MemberDTO)session.getAttribute("loginMember");
		if(loginMember == null)
			return false;
		comment.setMemberId(loginMember.getMemberId());
		commentService.writeComment(comment);
		return true;
	}
	//삭제
	@PostMapping("/api/comment/delete/{commentId}")
	public boolean delete(@PathVariable("commentId") int commentId, HttpSession session) {
		MemberDTO loginMember = (MemberDTO) session.getAttribute("loginMember");
		BoardCommentDTO comment = commentService.getComment(commentId);
		if (loginMember == null || comment == null) return false;

		boolean isWriter = loginMember.getMemberId() == comment.getMemberId();
		if (!isWriter && !memberService.isAdmin(loginMember)) return false;   // 남의 댓글

		commentService.deleteComment(commentId);
		return true;
	}
}
