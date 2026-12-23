package com.example.tftRecommend.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;

import com.example.tftRecommend.dto.GameItemsDTO;
import com.example.tftRecommend.dto.GameMetaDTO;
import com.example.tftRecommend.dto.GameResultDTO;
import com.example.tftRecommend.dto.GameUnitDTO;
import com.example.tftRecommend.mapper.GameMapper;

import tools.jackson.databind.JsonNode;

@Service
public class CollectService {
	@Autowired
	private RiotApiService riotApiService; //api 호출 담당
	@Autowired
	private GameMapper gameMapper; //DB 담당
	
	@Value("${tft.patch-start}")
	private long patchStart;
	@Value("${ddragon.version}")
	private String ddragonVersion;
	@Value("${tft.patch-name}")
	private String patchName;
	
	private List<String> puuids;
	private int index=0; 
	private Map<String, String> traitNames; // 시너지 이름
	
	
	
	public Map<String, Object> collectNext(){
		Map<String, Object> result = new HashMap<>();
		int saved =0;
		
		try {
			//처음이면 랭커 목록 + 시너지 이름 받기
			if(index==0 || puuids==null) {
				puuids = riotApiService.getChallengerPuuids();
				traitNames = loadTraitNames();
			}
			List<String> matchIds =riotApiService.getMatchIds(puuids.get(index));
			
			for(String matchId : matchIds) {
				if(gameMapper.countMatch(matchId)>0) continue;
				
				JsonNode info = riotApiService.getMatch(matchId).path("info");
				long gameDatetime = info.path("game_datetime").asLong();
				
				if(info.path("queue_id").asInt() ==1100  
					&& info.path("tft_set_number").asInt() ==19
					&& gameDatetime >= patchStart) {
					for(JsonNode p : info.path("participants")) {
						saveParticipant(matchId, gameDatetime, p);
					}
					saved ++;
				}
			}
			index ++;	//해당 랭커 끝...
			
		}catch(HttpClientErrorException e) {
			//제한 걸림-> 같은 랭커부터 다시 수집
			if(e.getStatusCode().value()==429) {
				result.put("limited", true);
				result.put("index", index);
				result.put("total", puuids == null ? 0 : puuids.size());
				result.put("saved", saved);
				result.put("done", false);
				return result;
			} 
			throw e;
		}
		
		int total = puuids.size();
		boolean done = index>= total;
		if(done) index=0;
		
		result.put("limited", false);
		result.put("index", done ? total : index);
		result.put("total", total);
		result.put("saved", saved);
		result.put("done", done);
		return result;
	}
	
//	1명 저장 -> 메타 - 결과 - 기물 - 아이템 
	private void saveParticipant(String matchId, long gameDatetime,JsonNode p) {
		// 메타 : 시너지 + 시너지 (활성화된 시너지 중 많이 활성화된 거 2개)
		JsonNode best1 = null;
		JsonNode best2 = null;
		for(JsonNode t : p.path("traits")) {
			// num_units<2 = 기물 2개 미만이라 시너지 활성화 불가 + tier_current <1 = 시너지 비활성화
			if(t.path("num_units").asInt()<2||t.path("tier_current").asInt()<1)
				continue;
			// 시너지 순위 매김 
			if(best1 == null || isBetter(t,best1)) {
				best2 = best1;
				best1 =t;
			}else if(best2 == null || isBetter(t,best2)) {
				best2 =t;
			}
		}
		//켜진 시너지 없으면 저장 x
		if (best1 == null) return; 
		
		
		String key1 = best1.path("name").asString();
		String metaKey = key1;
		String metaName = traitNames.getOrDefault(key1, key1);
		if(best2 != null) {
			String key2 = best2.path("name").asString();
			//(이름순으로 정렬) 같은 조합은 같은 메타 
			if(key1.compareTo(key2)>0) {
				String temp = key1;
				key1=key2;
				key2=temp;
			}
			metaKey = key1+"/" + key2;
			metaName = traitNames.getOrDefault(key1, key1)+" " + traitNames.getOrDefault(key2, key2);
		}
		
		GameMetaDTO meta = new GameMetaDTO();
		meta.setMetaKey(metaKey);
		meta.setMetaName(metaName);
		gameMapper.mergeMeta(meta);
		int metaId= gameMapper.selectMetaId(metaKey);

		// 결과 
		GameResultDTO result = new GameResultDTO();
		result.setResultId(gameMapper.selectNextResultId());
		result.setMatchId(matchId);
		result.setPlacement(p.path("placement").asInt());
		result.setGameDatetime(gameDatetime);
		result.setMetaId(metaId);
		gameMapper.insertResult(result);
		
		//기물 + 아이템 
		// 기물 + 아이템
				for (JsonNode u : p.path("units")) {
					GameUnitDTO unit = new GameUnitDTO();
					unit.setUnitId(gameMapper.selectNextUnitId());
					unit.setCharacterId(u.path("character_id").asString());
					unit.setStar(u.path("tier").asInt());
					unit.setResultId(result.getResultId());
					gameMapper.insertUnit(unit);

					for (JsonNode item : u.path("itemNames")) {
						GameItemsDTO items = new GameItemsDTO();
						items.setItemsName(item.asString());
						items.setUnitId(unit.getUnitId());
						gameMapper.insertItems(items);
					}
				}
			}

		// 기물 수 많은 순 → 단계 높은 순 → 이름순
		private boolean isBetter(JsonNode a, JsonNode b) {
		int unitsA = a.path("num_units").asInt();
		int unitsB = b.path("num_units").asInt();
		if (unitsA != unitsB) return unitsA > unitsB;
		int tierA = a.path("tier_current").asInt();
		int tierB = b.path("tier_current").asInt();
		if (tierA != tierB) return tierA > tierB;
		return a.path("name").asString().compareTo(b.path("name").asString()) < 0;
	}

		// Data Dragon에서 시너지 한글 이름 받기
		private Map<String, String> loadTraitNames() {
		String url = "https://ddragon.leagueoflegends.com/cdn/" + ddragonVersion + "/data/ko_KR/tft-trait.json";
		JsonNode root = RestClient.create().get().uri(url).retrieve().body(JsonNode.class);			
		Map<String, String> names = new HashMap<>();
		for (JsonNode t : root.path("data")) {
			names.put(t.path("id").asString(), t.path("name").asString());
		}
		return names;
		}
		
		// 수집 현황
		public Map<String, Object> getStatus() {
			Map<String, Object> status = new HashMap<>();
			status.put("gameCount", gameMapper.selectGameCount());
			status.put("lastCollected", gameMapper.selectLastCollected());
			status.put("patch", patchName);
			return status;
		}

	}
