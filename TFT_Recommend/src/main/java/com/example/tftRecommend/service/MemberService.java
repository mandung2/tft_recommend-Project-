package com.example.tftRecommend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.example.tftRecommend.dto.MemberDTO;
import com.example.tftRecommend.mapper.MemberMapper;

@Service
public class MemberService {
	@Autowired
	private MemberMapper memberMapper;
	
	//아이디 사용 가능? -> true
	public boolean checkLoginId(String memberLoginId) {
		return memberMapper.countLoginid(memberLoginId)==0;
	}
	
	//회원가입 (성공 true, 실패 false)
	public boolean join(MemberDTO member) {
		if(!checkLoginId(member.getMemberLoginid()))
			return false;
		memberMapper.insertMember(member);
		return true;
	}
	
//	로그인 
	public MemberDTO login(MemberDTO member) {
			return memberMapper.selectLogin(member);
	}
	
	//삭제 
	@Value("${tft.admin-id}")
	private String adminId;

	// 이 회원이 관리자인지
	public boolean isAdmin(MemberDTO member) {
		if (member == null) return false;
		return adminId.equals(member.getMemberLoginid());
	}
	
}
