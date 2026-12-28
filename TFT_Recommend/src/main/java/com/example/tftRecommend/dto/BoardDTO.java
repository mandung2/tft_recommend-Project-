package com.example.tftRecommend.dto;

import java.util.Date;
import java.util.List;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class BoardDTO {
	private int boardId; //게시글 아이디 
	private String boardTitle; // 게시글 제목 
	private String boardContent; //게시글 내용 
	private int boardHit; //조회수 
	private Date boardDate; //등록일 
	private int memberId; //회원 아이디 
	
	private List<BoardPhotoDTO> photos;   // 사진들 
	private String memberName;    
}
