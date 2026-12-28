package com.example.tftRecommend.dto;

import java.util.Date;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class BoardCommentDTO {
	private int commentId; //댓글 아이디 
	private String commentContent; //댓글 내용 
	private Date commentDate; //등록일 
	private int boardId; //게시글 아이디
	private int memberId; //회원 아이디 
	
	private String memberName; 
}
