package com.example.tftRecommend.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class GameItemsDTO {
	private int itemsId; //템 아이디
	private String itemsName; //템 이름 
	private int unitId; //유닛 아이디
}
