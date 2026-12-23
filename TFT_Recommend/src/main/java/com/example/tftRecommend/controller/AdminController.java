package com.example.tftRecommend.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.tftRecommend.service.CollectService;
import com.example.tftRecommend.service.RiotApiService;

import tools.jackson.databind.JsonNode;

@RestController
public class AdminController {
	@Autowired
	private RiotApiService riotApiService;
	
//	//확인용 
//	@GetMapping("/api/admin/test")
//	public Map<String, Object>test(){
//		List<String>puuids = riotApiService.getChallengerPuuids(); //랭커 목록 
//		List<String>matchIds=riotApiService.getMatchIds(puuids.get(0)); //게임 아이디
//		JsonNode match = riotApiService.getMatch(matchIds.get(0)); //첫 게임 상세 
//		
//		JsonNode info = match.path("info");
//		
//		Map<String, Object>result = new HashMap<>();
//		result.put("rankerCount", puuids.size()); //챌린저 몇명
//		result.put("matchIds", matchIds); 	//20개 판 아이디
//		result.put("queueId", info.path("queue_id").asInt()); //1100이면 랭크 
//		result.put("setNumber", info.path("tft_set_number").asInt()); //시즌 19
//		result.put("gameDatetime", info.path("game_datetime").asLong()); //게임 날짜
//		result.put("participantCount", info.path("participants").size()); //참여자 8명(최소)
//		return result;
//	}
	@Autowired
	private CollectService collectService;
	
	@PostMapping("/api/admin/collect/next")
	public Map<String, Object> collectNext() {
		return collectService.collectNext();
	}
	
	@GetMapping("/api/admin/status")
	public Map<String, Object> status() {
		return collectService.getStatus();
	}
}
