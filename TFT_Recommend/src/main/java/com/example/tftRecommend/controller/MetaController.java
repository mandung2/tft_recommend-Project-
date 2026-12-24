package com.example.tftRecommend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.example.tftRecommend.dto.GameMetaDTO;
import com.example.tftRecommend.service.MetaService;

@RestController
public class MetaController {
	@Autowired
	private MetaService metaService;
	
	//메타 순위 GET /api/meta/rank
	@GetMapping("/api/meta/rank")
	public List<GameMetaDTO> rank(){
		return metaService.getMetaRank();
	}
		
//	메타 상세 
	@GetMapping ("/api/meta/detail/{metaId}")
	public Map<String, Object>detail(@PathVariable("metaId")int metaId){
		return metaService.getMetaDetail(metaId);
	
	}
}
