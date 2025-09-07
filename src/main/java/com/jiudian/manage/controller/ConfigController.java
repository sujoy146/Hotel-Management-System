package com.jiudian.manage.controller;

import com.jiudian.manage.model.Config;
import com.jiudian.manage.service.ConfigService;
import com.jiudian.manage.until.State;
import com.jiudian.manage.until.StateSignal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/config")
public class ConfigController {

    @Autowired
    private ConfigService configService;

    /**
     * 获取配置
     */
    @RequestMapping("/getConfig.do")
    public Map<String, Object> getConfig() {
        Config config = configService.get();
        StateSignal signal = new StateSignal();
        if (config != null) {
            signal.put(State.SuccessCode);
            signal.put(State.SuccessMessage);
            signal.put("config", config);
        } else {
            signal.put(State.ErrorCode);
            signal.put(State.ErrorMessage);
        }
        return signal.getResult();
    }

    /**
     * 修改配置
     */
    @RequestMapping("/updateConfig.do")
    public Map<String, Object> updateConfig(
            @RequestParam double managesalary,
            @RequestParam double staffsalary,
            @RequestParam double cleanerssalary,
            @RequestParam double manage,
            @RequestParam double staff,
            @RequestParam double cleaner,
            @RequestParam(required = false, defaultValue = "-1") double totalmoney,
            @RequestParam(required = false, defaultValue = "-1") double totalroom
    ) {
        boolean update = configService.update(managesalary, staffsalary, cleanerssalary, manage, staff, cleaner, totalmoney, totalroom);
        StateSignal signal = new StateSignal();
        if (update) {
            signal.put(State.SuccessCode);
            signal.put(State.SuccessMessage);
        } else {
            signal.put(State.ErrorCode);
            signal.put(State.ErrorMessage);
        }
        return signal.getResult();
    }
}
