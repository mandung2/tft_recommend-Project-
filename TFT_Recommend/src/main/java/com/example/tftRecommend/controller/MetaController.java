package com.example.tftRecommend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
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
}
