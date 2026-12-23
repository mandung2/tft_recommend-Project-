package com.example.tftRecommend.service;

import java.net.URI;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import tools.jackson.databind.JsonNode;

@Service
public class RiotApiService {
	// 라이엇 API 기본 주소
	private static final String KR_URL = "https://kr.api.riotgames.com";     // 랭커 목록
	private static final String ASIA_URL = "https://asia.api.riotgames.com"; // 게임 기록

	//API 키
	@Value("${riot.api.key}")
	private String apiKey;

	// 다른 서버(API)를 부르는 도구 - 한 번 만들고 계속 사용
	private final RestClient restClient = RestClient.create();

	// [공통] 라이엇 API 호출
	private JsonNode callApi(String url) {
		JsonNode root = restClient.get()
							.uri(URI.create(url))
							.header("X-Riot-Token", apiKey)   
							.retrieve()
							.body(JsonNode.class);
		return root;
	}                                                       

	// 챌린저 랭커 puuid 목록
	public List<String> getChallengerPuuids() {
		JsonNode root = callApi(KR_URL + "/tft/league/v1/challenger");
		List<String> puuids = new ArrayList<>();
		for (JsonNode entry : root.path("entries")) {
			puuids.add(entry.path("puuid").asString());
		}
		return puuids;
	}

	// 랭커 한 명의 최근 게임 20개
	public List<String> getMatchIds(String puuid) {
		JsonNode root = callApi(ASIA_URL + "/tft/match/v1/matches/by-puuid/" + puuid + "/ids?count=20");
		List<String> matchIds = new ArrayList<>();
		for (JsonNode id : root) {
			matchIds.add(id.asString());                      
		}
		return matchIds;                                     
	}

	// 게임 하나의 상세 정보
	public JsonNode getMatch(String matchId) {
		return callApi(ASIA_URL + "/tft/match/v1/matches/" + matchId);
	}
}