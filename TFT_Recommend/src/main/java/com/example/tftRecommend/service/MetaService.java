package com.example.tftRecommend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.example.tftRecommend.dto.GameMetaDTO;
import com.example.tftRecommend.mapper.MetaMapper;

@Service
public class MetaService {

	@Autowired
	private MetaMapper metaMapper;
	
	@Value("${tft.patch-start}")
	private long patchStart; 
	
	@Value("${tft.min-games}")
	private int minGames;
	
	
	public List<GameMetaDTO>getMetaRank(){
		List<GameMetaDTO> list = metaMapper.selectMetaRank(patchStart, minGames);
		//메타마다 (8개 기물 많이 쓴거 ) 
		for(GameMetaDTO meta:list) {
			meta.setUnits(metaMapper.selectCoreUnits(meta.getMetaId(), patchStart));
		}
		return list;
	}
	


	
}
