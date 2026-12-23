package com.example.tftRecommend.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class GameUnitDTO {
	private int unitId; //유닛 아이디 
	private String characterId; //기물 아이디 
	private int star; //별 갯수 
	private int resultId; //결과 아이디
}
