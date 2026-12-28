package com.example.tftRecommend.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.example.tftRecommend.dto.BoardDTO;
import com.example.tftRecommend.dto.BoardPhotoDTO;
import com.example.tftRecommend.dto.MemberDTO;
import com.example.tftRecommend.mapper.BoardMapper;
import com.example.tftRecommend.util.FileStore;

@Service
public class BoardService {
	public static final int MAX_PHOTO_COUNT =10;
	@Autowired
	private BoardMapper boardMapper;
	
	@Autowired
	private FileStore fileStore;
	
	//목록 + 페이지 수 
	public Map<String, Object>getBoardList(int page,String keyword){
		int offset =(page-1)*10;
		int total = boardMapper.countBoard(keyword);
		int totalPage = (total +9)/10;
		
		Map<String, Object> result = new HashMap<>();
		result.put("list", boardMapper.selectBoardList(keyword, offset));
		result.put("total", total);  
		result.put("totalPage", totalPage);    
		return result;
	}
	
	//상세 
	public BoardDTO getBoardDetail(int boardId) {
		boardMapper.updateHit(boardId);
		BoardDTO board = boardMapper.selectBoardDetail(boardId);
		if(board==null) 
			return null;
		board.setPhotos(boardMapper.selectPhotos(boardId));
		return board;
	}
	
	// 등록 
	@Transactional
	public int writeBoard(BoardDTO board, List<MultipartFile>files) {
		List<MultipartFile> uploadFiles = removeEmptyFiles(files);
		checkImages(uploadFiles,0);
		
		boardMapper.insertBoard(board);
		savePhotos(board.getBoardId(), uploadFiles);
		return board.getBoardId();
	}

	// ================================================
	// 아래는 이 클래스 안에서만 쓰는 도우미 메서드 (private)
	// ================================================

	// 파일을 하나도 고르지 않아도 브라우저는 "빈 파일 1개"를 보낸다 → 빈 파일은 걸러 낸다
	private List<MultipartFile> removeEmptyFiles(List<MultipartFile> files) {
		List<MultipartFile> result = new ArrayList<>();
		if (files == null) return result;
		for (MultipartFile file : files) {
			if (!file.isEmpty()) result.add(file);
		}
		return result;
	}

	// 개수·확장자 검사 (currentCount : 이미 있는 사진 수)
	private void checkImages(List<MultipartFile> uploadFiles, int currentCount) {
		if (currentCount + uploadFiles.size() > MAX_PHOTO_COUNT) {
			throw new IllegalArgumentException("사진은 최대 " + MAX_PHOTO_COUNT + "장까지 올릴 수 있습니다");
		}
		for (MultipartFile file : uploadFiles) {
			if (!fileStore.isImage(file)) {
				throw new IllegalArgumentException("이미지 파일만 올릴 수 있습니다 : " + file.getOriginalFilename());
			}
		}
	}

	// 폴더에 저장 + BOARD_PHOTO 에 이름 저장
	private void savePhotos(int boardId, List<MultipartFile> uploadFiles) {
		for (MultipartFile file : uploadFiles) {
			BoardPhotoDTO photo = new BoardPhotoDTO();
			photo.setPhotoName(fileStore.storeFile(file));   
			photo.setBoardId(boardId);
			boardMapper.insertPhoto(photo);
		}
	}
	
	//  수정 
	public BoardDTO getBoardForEdit(int boardId) {
		BoardDTO board = boardMapper.selectBoardDetail(boardId);
		if (board == null) return null;
		board.setPhotos(boardMapper.selectPhotos(boardId));
		return board;
	}

	//  사진 빼기 새 사진 저장
	@Transactional
	public void updateBoard(BoardDTO board, List<Integer> deletePhotoIds, List<MultipartFile> files) {
		int boardId = board.getBoardId();
		List<MultipartFile> uploadFiles = removeEmptyFiles(files);

		// 뺄 사진 골라 두기 (다른 글 사진 번호 무시)
		List<BoardPhotoDTO> deletePhotos = new ArrayList<>();
		if (deletePhotoIds != null) {
			for (int photoId : deletePhotoIds) {
				BoardPhotoDTO photo = boardMapper.selectPhoto(photoId);
				if (photo != null && photo.getBoardId() == boardId) deletePhotos.add(photo);
			}
		}

		//  사진 수가 10장을 넘는지 검사 
		int remainCount = boardMapper.countPhotos(boardId) - deletePhotos.size();
		checkImages(uploadFiles, remainCount);

		//  사진 빼기
		for (BoardPhotoDTO photo : deletePhotos) {
			fileStore.deleteFile(photo.getPhotoName());
			boardMapper.deletePhoto(photo.getPhotoId());
		}

		//  글 수정 + 새 사진 저장
		boardMapper.updateBoard(board);
		savePhotos(boardId, uploadFiles);
	}	
	
	//삭제 
	
	@Transactional
	public void deleteBoard(int boardId) {
		for(BoardPhotoDTO photo : boardMapper.selectPhotos(boardId)) {
			fileStore.deleteFile(photo.getPhotoName());
		}
		boardMapper.deleteBoard(boardId);
	}

	
}

