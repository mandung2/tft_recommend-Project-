package com.example.tftRecommend.util;

import java.io.File;
import java.io.IOException;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

@Component
public class FileStore {

    // 허용할 이미지 확장자 목록 소문자로 비교
    private static final List<String> IMAGE_EXTENSIONS = List.of("jpg", "jpeg", "png", "gif", "webp");

    @Value("${file.upload-path}")
    private String uploadPath;

    // 폴더에 저장하고 이름을 돌려준다
    public String storeFile(MultipartFile file) {
        // 1) 원래 이름에서 확장자만 꺼낸다 "덱.png" → ".png"
        String originalName = file.getOriginalFilename();
        String ext = originalName.substring(originalName.lastIndexOf("."));

        // 겹치지 않는 새 이름 UUID + 확장자
        String savedName = UUID.randomUUID().toString() + ext;

        // 저장할 폴더가 없으면 만든다
        File folder = new File(uploadPath);
        if (!folder.exists()) {
            folder.mkdirs();
        }

        // 디스크에 저장
        try {
            file.transferTo(new File(uploadPath + savedName));
        } catch (IOException e) {
            // RuntimeException 으로 바꿔 던져서, 저장 실패 시 DB 작업도 함께 취소되게 한다
            throw new RuntimeException("파일 저장에 실패했습니다 : " + originalName, e);
        }
        return savedName;
    }

    // 삭제 
    public void deleteFile(String savedName) {
        File file = new File(uploadPath + savedName);
        if (file.exists()) {
            file.delete();
        }
    }

    //  이미지 확장자인지 확인 
    public boolean isImage(MultipartFile file) {
        String originalName = file.getOriginalFilename();
        if (originalName == null || !originalName.contains(".")) {
            return false;
        }
        String ext = originalName.substring(originalName.lastIndexOf(".") + 1).toLowerCase();
        return IMAGE_EXTENSIONS.contains(ext);
    }
}