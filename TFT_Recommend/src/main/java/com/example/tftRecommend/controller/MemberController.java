package com.example.tftRecommend.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.tftRecommend.dto.MemberDTO;
import com.example.tftRecommend.service.MemberService;

import jakarta.servlet.http.HttpSession;

@RestController
public class MemberController {
	@Autowired
	private MemberService memberService;
	@Value("${tft.admin-id}")
	private String adminId;
	
	//아이디 중복 확인 
	@GetMapping("/api/member/check")
	public boolean check(@RequestParam("loginId")String loginId) {
		return memberService.checkLoginId(loginId);
	}
	
	//회원가입 
	@PostMapping("/api/member/join")
	public boolean join(@RequestBody MemberDTO member) {
		return memberService.join(member);
	}
	
//	로그인 
	@PostMapping("/api/member/login")
	public boolean login(@RequestBody MemberDTO member, HttpSession session) {
		MemberDTO loginMember = memberService.login(member);
		if(loginMember==null)
			return false; 
		session.setAttribute("loginMember", loginMember);
		return true;
	}
	
//	로그아웃 
	@PostMapping("/api/member/logout")
	public void logout(HttpSession session) {
		session.invalidate(); 
	}
	
	@GetMapping("/api/member/me")
	public Map<String, Object>me(HttpSession session){
		MemberDTO loginMember = (MemberDTO)session.getAttribute("loginMember");
		Map<String, Object>result = new HashMap<>();
		if(loginMember == null) {
			result.put("login", false);
			return result;
		}
		result.put("login", true);
		result.put("memberId", loginMember.getMemberId());
		result.put("memberName", loginMember.getMemberName());
		result.put("admin", adminId.equals(loginMember.getMemberLoginid()));
		return result;
	}
}
