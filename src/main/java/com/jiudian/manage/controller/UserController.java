package com.jiudian.manage.controller;

import com.jiudian.manage.model.User;
import com.jiudian.manage.service.impl.UserServiceImpl;
import com.jiudian.manage.until.State;
import com.jiudian.manage.until.StateSignal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserServiceImpl userService;

    /**
     * Login (without captcha)
     */
    @RequestMapping("/login.do")
    public Map<String, Object> login(@RequestParam String useraccount,
                                     @RequestParam String password) {
        StateSignal signal = new StateSignal();
        int[] login = userService.login(useraccount, password);

        if (login != null) {
            signal.put(State.SuccessCode);
            signal.put(State.SuccessMessage);
            signal.put("userid", login[0]);
            signal.put("power", login[1]);
        } else {
            signal.put(State.ErrorCode);
            signal.put(State.ErrorMessage);
        }

        return signal.getResult();
    }

    /**
     * Add user
     */
    @RequestMapping("/addUser.do")
    public Map<String, Object> addUser(@RequestParam String useraccount,
                                       @RequestParam String password,
                                       @RequestParam String power) {
        boolean success = userService.addUser(useraccount, password, Integer.parseInt(power));
        StateSignal signal = new StateSignal();
        if (success) {
            signal.put(State.SuccessCode);
            signal.put(State.SuccessMessage);
        } else {
            signal.put(State.ErrorCode);
            signal.put(State.ErrorMessage);
        }
        return signal.getResult();
    }

    /**
     * Update user
     */
    @RequestMapping("/updateUser.do")
    public Map<String, Object> updateUser(@RequestParam int userid,
                                          @RequestParam(required = false, defaultValue = "null") String password,
                                          @RequestParam(required = false, defaultValue = "null") String username,
                                          @RequestParam(required = false, defaultValue = "-1") int age,
                                          @RequestParam(required = false, defaultValue = "-1") int power,
                                          @RequestParam(required = false, defaultValue = "null") String IDnumber,
                                          @RequestParam(required = false, defaultValue = "null") String phonenumber) {
        boolean success = userService.alterUser(userid, password, username, age, power, IDnumber, phonenumber);
        StateSignal signal = new StateSignal();
        if (success) {
            signal.put(State.SuccessCode);
            signal.put(State.SuccessMessage);
        } else {
            signal.put(State.ErrorCode);
            signal.put(State.ErrorMessage);
        }
        return signal.getResult();
    }

    /**
     * Delete user
     */
    @RequestMapping("/delUser.do")
    public Map<String, Object> delUser(@RequestParam("userid") Integer userid) {
        boolean success = userService.delUser(userid);
        StateSignal signal = new StateSignal();
        if (success) {
            signal.put(State.SuccessCode);
            signal.put(State.SuccessMessage);
        } else {
            signal.put(State.ErrorCode);
            signal.put(State.ErrorMessage);
        }
        return signal.getResult();
    }

    /**
     * Get all users
     */
    @RequestMapping("/getAllUser.do")
    public Map<String, Object> getAllUser(@RequestParam int pageNum,
                                          @RequestParam int pageSize) {
        List<User> allUser = userService.getAllUser(pageNum, pageSize);
        StateSignal signal = new StateSignal();
        if (allUser != null) {
            signal.put(State.SuccessCode);
            signal.put(State.SuccessMessage);
            signal.put("List", allUser);
            signal.put("pageNum", pageNum);
            signal.put("pageSize", pageSize);
        } else {
            signal.put(State.ErrorCode);
            signal.put(State.ErrorMessage);
        }

        return signal.getResult();
    }

    /**
     * Get users by power
     */
    @RequestMapping("/getUserByPower.do")
    public Map<String, Object> getUserByPower(@RequestParam int power,
                                              @RequestParam int pageNum,
                                              @RequestParam int pageSize) {
        List<User> users = userService.getUserByPower(power, pageNum, pageSize);
        StateSignal signal = new StateSignal();
        if (users != null) {
            signal.put(State.SuccessCode);
            signal.put(State.SuccessMessage);
            signal.put("List", users);
            signal.put("pageNum", pageNum);
            signal.put("pageSize", pageSize);
        } else {
            signal.put(State.ErrorCode);
            signal.put(State.ErrorMessage);
        }
        return signal.getResult();
    }

    /**
     * Get user by ID
     */
    @RequestMapping("/getUserById.do")
    public Map<String, Object> getUserById(@RequestParam int userid) {
        User user = userService.selectUser(userid);
        StateSignal signal = new StateSignal();
        if (user != null) {
            signal.put(State.SuccessCode);
            signal.put(State.SuccessMessage);
            signal.put("user", user);
        } else {
            signal.put(State.ErrorCode);
            signal.put(State.ErrorMessage);
        }
        return signal.getResult();
    }
}
