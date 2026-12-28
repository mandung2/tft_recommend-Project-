package com.example.tftRecommend.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.example.tftRecommend.dto.BoardDTO;
import com.example.tftRecommend.dto.BoardPhotoDTO;

@Mapper
public interface BoardMapper {
	//목록 10개씩
	List<BoardDTO> selectBoardList(@Param("keyword")String keyword, 
								@Param("offset")int offset);
	//전체 글 수 (페이징)
	int countBoard(@Param("keyword")String keyword);
	
	//게시글 상세 
	BoardDTO selectBoardDetail (int boardId);
	
	//조회수 1 
	void updateHit(int boardId);
	
	//이미지
	List<BoardPhotoDTO> selectPhotos(int boardId);
	
	//글 작성 
	void insertBoard (BoardDTO board);
	
	//이미지 
	void insertPhoto (BoardPhotoDTO photo);
	
	//수정 
	void updateBoard(BoardDTO board);
	
	//사진 조회 
	BoardPhotoDTO selectPhoto(int photoId);
	
	//사진 빼기 
	void deletePhoto(int photoId);
	
	// 사진 수 
	int countPhotos(int boardId);
	
	// 삭제 
	void deleteBoard(int boardId);
}
