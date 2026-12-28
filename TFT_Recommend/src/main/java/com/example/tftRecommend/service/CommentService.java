package com.example.tftRecommend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.tftRecommend.dto.BoardCommentDTO;
import com.example.tftRecommend.mapper.CommentMapper;

@Service
public class CommentService {
	@Autowired
	private CommentMapper commentMapper;
	
	//목록
	public List<BoardCommentDTO>getComments(int boardId){
		return commentMapper.selectComments(boardId);
	}
	
	// 댓 하나 
	public BoardCommentDTO getComment(int commentId) {
		return commentMapper.selectComment(commentId);
	}
	
	//작성 
	public void writeComment(BoardCommentDTO comment) {
		commentMapper.insertComment(comment);
	}
	
	//삭제
	public void deleteComment(int commentId) {
		commentMapper.deleteComment(commentId);
	}
}
