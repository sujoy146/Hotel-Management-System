$(document).ready(function(){
    var h = $(window).height();
    $("#main").css("height", h);

    $("#loginBtn").click(function(){
        login();
    });
});

// Login only with username + password
function login(){
    var user = $("#inputName").val();
    var pwd = $("#inputPassword").val();

    $.ajax({
        type: "POST",
        url: "./user/login.do",
        dataType: "JSON",
        data: {
            "useraccount": user,
            "password": pwd
        },
        success: function(data){
            console.log(data);
            if(data.code == "0"){
                var urlString = "pages/myCenter.html?power=" + data.power + "&userid=" + data.userid;
                window.location.href = urlString;
            } else if(data.code == "-1"){
                alert("Username or password incorrect");
            }
        },
        error: function(){
            alert("Login error occurred");
        }
    });
}
