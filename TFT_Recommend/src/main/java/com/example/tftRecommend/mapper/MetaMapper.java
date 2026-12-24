package com.example.tftRecommend.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import com.example.tftRecommend.dto.GameMetaDTO;

@Mapper
public interface MetaMapper {
//	메타 순위 
	List<GameMetaDTO>selectMetaRank(@Param("patchStart")long patchStart,
									@Param("minGames")int minGames);
	
	//덱 추천 (메타 안에서 많이 쓰인 기물 순위)
	List<String> selectCoreUnits(@Param("metaId") int metaId, @Param("patchStart") long patchStart);
	 	
}
