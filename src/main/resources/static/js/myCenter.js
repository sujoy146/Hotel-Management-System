(function($){
	$.getData=function(name){
		var reg=new RegExp("(^|&)"+name+"=([^&]+)(&|$)?");
		var result = window.location.search.substr(1).match(reg);
		if (result!= null) return result[2]; return null;		
	}
})(jQuery);

var power=$.getData('power');
var userid=$.getData('userid');


$(document).ready(function(){
	$("#mainFrame").attr("src","all_infor.html?userid="+userid+"&power="+power);
	$("inputNone").attr("value",userid);
	var h=$(window).height();
	$("#tagList").css("height",h);
	$("#mainFrame").css("height",h);
	setList();
})

function setList() {
    var tagList = " ";
    if (power == "0") { // Admin
        tagList = `
            <a href="all_infor.html?userid=${userid}&power=${power}" target="mainFrame" class="list-group-item active">
                <i class="fa fa-user"></i> Personal Info
            </a>
            <a href="ad_manage.html" target="mainFrame" class="list-group-item">
                <i class="fa fa-users"></i> Staff Management
            </a>
            <a href="ad_order.html" target="mainFrame" class="list-group-item">
                <i class="fa fa-shopping-cart"></i> Order Management
            </a>
            <a href="ad_salary.html" target="mainFrame" class="list-group-item">
                <i class="fa fa-dollar-sign"></i> Salary Management
            </a>`;
    }
    else if (power == "1") { // Manager
        tagList = `
            <a href="all_infor.html?userid=${userid}&power=${power}" target="mainFrame" class="list-group-item active">
                <i class="fa fa-user"></i> Personal Info
            </a>
            <a href="manage_staff.html" target="mainFrame" class="list-group-item">
                <i class="fa fa-users"></i> Employee Management
            </a>
            <a href="manage_room.html" target="mainFrame" class="list-group-item">
                <i class="fa fa-bed"></i> Room Management
            </a>
            <a href="ad_order.html" target="mainFrame" class="list-group-item">
                <i class="fa fa-shopping-cart"></i> Order Management
            </a>`;
    }
    else if (power == "2") { // Staff
        tagList = `
            <a href="all_infor.html?userid=${userid}&power=${power}" target="mainFrame" class="list-group-item active">
                <i class="fa fa-user"></i> Personal Info
            </a>
            <a href="staff_room.html?userid=${userid}" target="mainFrame" class="list-group-item">
                <i class="fa fa-bed"></i> Book Room
            </a>
            <a href="staff_order.html" target="mainFrame" class="list-group-item">
                <i class="fa fa-shopping-cart"></i> Order Management
            </a>
            <a href="staff_cleaner.html" target="mainFrame" class="list-group-item">
                <i class="fa fa-broom"></i> Cleaner Management
            </a>`;
    }
    else if (power == "3") { // Cleaner
        tagList = `
            <a href="all_infor.html?userid=${userid}&power=${power}" target="mainFrame" class="list-group-item active">
                <i class="fa fa-user"></i> Personal Info
            </a>
            <a href="cleaner_room.html" target="mainFrame" class="list-group-item">
                <i class="fa fa-bed"></i> Room Management
            </a>`;
    }

    $("#tagList").append(tagList);
    tagList = $("#tagList").children("a");
    tagList.on('click', function (event) {
        changeColor(event)
    });
}


function changeColor(event){
	var obj=event.target;
	var objSi=$(obj).siblings();
	$(obj).attr("class","list-group-item active");
	$(objSi).attr("class","list-group-item ");
}
