package com.example.tftRecommend.mapper;

import org.apache.ibatis.annotations.Mapper;

import com.example.tftRecommend.dto.MemberDTO;

@Mapper
public interface MemberMapper {
	//같은 아이디 확인 
	int countLoginid(String memberLoginid);
	
	//회원가입
	void insertMember(MemberDTO member);
	
	//로그인 
	MemberDTO selectLogin(MemberDTO member);

}
