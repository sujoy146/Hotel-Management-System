package com.jiudian.manage.controller;

import com.jiudian.manage.model.Order;
import com.jiudian.manage.service.OrderService;
import com.jiudian.manage.service.impl.OrderServiceImpl;
import com.jiudian.manage.until.State;
import com.jiudian.manage.until.StateSignal;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/order")
public class OrderController {

    @Autowired
    private OrderServiceImpl orderService;

    /**
     * 添加订单
     */
    @RequestMapping("/addOrder.do")
    public Map<String, Object> addOrder(
            @RequestParam String householdname,
            @RequestParam String id,
            @RequestParam String starttime,
            @RequestParam String endtime,
            @RequestParam int roomid,
            @RequestParam int userid
    ) {
        boolean success = orderService.addOrder(householdname, id, starttime, endtime, roomid, userid);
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
     * 删除订单（管理员权限）
     */
    @RequestMapping("/delOrder.do")
    public Map<String, Object> delOrder(@RequestParam int orderid) {
        boolean success = orderService.delOrder(orderid);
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
     * 修改订单的状态
     */
    @RequestMapping("/updateOrderState.do")
    public Map<String, Object> updateOrderState(@RequestParam int orderid, @RequestParam int state) {
        boolean success = orderService.updateOrderState(orderid, state);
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
     * 获取所有订单
     */
    @RequestMapping("/getAllOrder.do")
    public Map<String, Object> getAllOrder(@RequestParam int pageNum, @RequestParam int pageSize) {
        List<Order> allOrder = orderService.getAllOrder(pageNum, pageSize);
        StateSignal signal = new StateSignal();
        if (allOrder != null) {
            signal.put(State.SuccessCode);
            signal.put(State.SuccessMessage);
            signal.put("List", allOrder);
            signal.put("pageNum", pageNum);
            signal.put("pageSize", pageSize);
        } else {
            signal.put(State.ErrorCode);
            signal.put(State.ErrorMessage);
        }
        return signal.getResult();
    }
}
