package com.example.tftRecommend.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.example.tftRecommend.dto.BoardCommentDTO;

@Mapper
public interface CommentMapper {
	//댓글 .....
	List<BoardCommentDTO> selectComments(int boardId);
	
	//하나 조회
	BoardCommentDTO selectComment(int commentId);
	
	//댓글 추가
	void insertComment(BoardCommentDTO comment);
	
	//댓글 삭제 
	void deleteComment(int commentId);
}
