package com.jiudian.manage.controller;

import com.jiudian.manage.service.UserService;
import com.jiudian.manage.until.FileUtil;
import com.jiudian.manage.until.State;
import com.jiudian.manage.until.StateSignal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/upFile")
public class FileController {

    @Autowired
    private UserService userService;

    @RequestMapping("/upFilePhoto.do")
    public Map<String, Object> upFilePhoto(@RequestParam MultipartFile file, @RequestParam int userid) {
        String fileName = UUID.randomUUID().toString() + file.getOriginalFilename();
        String filePath = ".\\src\\main\\resources\\static\\File\\";
        String realFilePath = "File\\" + fileName;

        boolean photo = userService.photo(userid, realFilePath);
        boolean uploaded = false;
        try {
            uploaded = FileUtil.uploadFile(file.getBytes(), filePath, fileName);
        } catch (Exception e) {
            e.printStackTrace();
        }

        StateSignal signal = new StateSignal();
        if (uploaded && photo) {
            signal.put(State.SuccessCode);
            signal.put(State.SuccessMessage);
        } else {
            signal.put(State.ErrorCode);
            signal.put(State.ErrorMessage);
        }

        return signal.getResult();
    }
}
