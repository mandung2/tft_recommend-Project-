package com.example.tftRecommend.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class BoardPhotoDTO {
	private int photoId; //사진 아이디
	private String photoName; //사진 이름 
	private int boardId; //게시글 아이디
}
