package com.jiudian.manage.until;

public enum  State {
    SuccessCode("code","0"),SuccessMessage("message","Success"),
    ErrorCode("code","-1"),ErrorMessage("message","Failure")
    ;


    public String name;
    public String message;
    State(String name,String message) {
        this.name = name;
        this.message = message;
    }
    public String getName() {
        return name;
    }

    public String getMessage() {
        return message;
    }

}
