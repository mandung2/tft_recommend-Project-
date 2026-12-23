package com.example.tftRecommend.mapper;

import org.apache.ibatis.annotations.Mapper;

import com.example.tftRecommend.dto.GameItemsDTO;
import com.example.tftRecommend.dto.GameMetaDTO;
import com.example.tftRecommend.dto.GameResultDTO;
import com.example.tftRecommend.dto.GameUnitDTO;

@Mapper
public interface GameMapper {
	// 새로운 판인지 아닌지 (새 판 ->0)
	int countMatch(String matchId);
	
	//메타 
	void mergeMeta(GameMetaDTO meta);
	int selectMetaId(String metaKey);
	
	//게임 결과 
	int selectNextResultId();
	void insertResult(GameResultDTO result);
	
	//기물 
	int selectNextUnitId();
	void insertUnit(GameUnitDTO unit);
	
	//아이템
	void insertItems(GameItemsDTO items);
	
	// 수집 현황
	int selectGameCount();
	String selectLastCollected();
}
