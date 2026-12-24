package com.example.tftRecommend.dto;

import java.util.List;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class GameMetaDTO {
	private int metaId; //덱 아이디 
	private String metaKey; // 시너지 조합 
	private String metaName; //덱 이름 (시너지 + 시너지) 
	
	// 메타 순위 통계 
	private int games;           // 판 수
	private double avgPlacement; // 평균 등수
	private int top4Rate;        // 순방률 %
	private int winRate; 		//승률
	
	private List<String> units;   // 핵심 기물 8개 (DA_Jax19 …)
}
