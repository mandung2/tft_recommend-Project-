package com.example.tftRecommend.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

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
	//메타 상세 
	public Map<String, Object> getMetaDetail(int metaId){
		GameMetaDTO meta = metaMapper.selectMetaDetail(metaId, patchStart);
		if(meta == null)
			return null; //없는 메타 
		List<String> units = metaMapper.selectCoreUnits(metaId, patchStart);
		meta.setUnits(units);
		
		//기물마다 아이템 갯수 3개 
		Map<String,List<String>> items = new HashMap<>();
		for(String characterId : units) {
			items.put(characterId, metaMapper.selectUnitItems(metaId, characterId ,patchStart));
		}
		Map<String,Object> result = new HashMap<>();
		result.put("meta", meta);
		result.put("items", items);
		return result;
	}


	
}
