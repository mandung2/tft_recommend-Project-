package com.example.tftRecommend.dto;

import java.util.Date;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class GameResultDTO {
	private int resultId; //결과 아이디 
	private String matchId; //경기 아이디 
	private int placement; //등수 
	private long gameDatetime; //게임 경기 날짜 
	private Date collectedDate; //수집 날짜
	private int metaId; //덱 아이디 
}
