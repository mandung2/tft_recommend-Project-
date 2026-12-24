package com.example.tftRecommend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.tftRecommend.dto.MemberDTO;
import com.example.tftRecommend.service.MemberService;

@RestController
public class MemberController {
	@Autowired
	private MemberService memberService;
	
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
}
