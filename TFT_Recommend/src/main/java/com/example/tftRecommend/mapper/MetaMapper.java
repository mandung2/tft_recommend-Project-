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
	 	
}
