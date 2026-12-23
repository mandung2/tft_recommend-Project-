package com.example.tftRecommend.dto;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class MemberDTO {
	private int memberId; //회원 번호 
	private String memberLoginid; // 로그인 아이디 
	private String memberPwd; //로그인 패스워드 
	private String memberName; //닉네임 

}
