var pageNum=1;
var pageSize=8;
var l;

$(document).ready(function(){
	getStaffList();
	$("#pre").on('click',function(){
		getPre();
	});
	$("#next").on('click',function(){
		getNext();
	});

})


function isEmptyObject(e) {
	var t;
	for (t in e)
		return 0;
	return 1;
}



var list;
function getStaffList(){
	$.ajax({
		type:"post",
		url:"../user/getAllUser.do",
		dataType:"JSON",
		data:{
			"pageNum":pageNum,
			"pageSize":pageSize
		},
		success:function(data){
			if(data.code=="0"){
				if(isEmptyObject(data.List)&&pageNum>0){
					pageNum=pageNum-1;
					getStaffList();
				}
				else{
					var power=" ";
					var htmlStr=" ";
					var btnStr=" ";
					list=data.List;
					l=0;
					$("#pre").css("display","block");
					$("#next").css("display","block");
					$("#staffList").empty();
					$("#staffList").append("<tr><th>Account</th><th>Employee ID</th><th>Name</th><th>Age</th><th>Position</th><th>Contact</th><th>Actions</th></tr>")
					for(i in list){
						if(list[i].power=="0") {
							power="Administrator";
							btnStr=" ";
						}
						else if(list[i].power=="1") {
                            power="Manager";
                            btnStr="<input type=\"button\" id=\"setStaff\" data-userid=\""+list[i].userid+"\" class=\"btn btn-success\" value=\"Set as Employee\"/> <input type=\"button\" id=\"delUser\" data-userid=\""+list[i].userid+"\" class=\"btn btn-danger\" value=\"Delete\"/>"
                        }
                        else if(list[i].power=="2") {
                            power="Employee";
                            btnStr="<input type=\"button\" id=\"setManage\" data-userid=\""+list[i].userid+"\" class=\"btn btn-success\" value=\"Set as Manager\"/> <input type=\"button\" id=\"setPwd\" data-userid=\""+list[i].userid+"\" class=\"btn btn-info\" value=\"Reset Password\"/> <input type=\"button\" id=\"delUser\" data-userid=\""+list[i].userid+"\" class=\"btn btn-danger\" value=\"Delete\"/>"
                        }
                        else {
                            power="Cleaner";
                            btnStr="<input type=\"button\" id=\"setPwd\" data-userid=\""+list[i].userid+"\" class=\"btn btn-info\" value=\"Reset Password\"/> <input type=\"button\" id=\"delUser\" data-userid=\""+list[i].userid+"\" class=\"btn btn-danger\" value=\"Delete\"/> "
                        }

                        htmlStr="<tr data-userid=\""+list[i].userid+"\"><td>"+list[i].useraccount+"</td><td>"+list[i].idnumber+"</td><td>"+list[i].username+"</td><td>"+list[i].age+"</td><td>"+power+"</td><td>"+list[i].phonenumber+"</td><td>"+btnStr+"</td></tr>";
                        $("#staffList").append(htmlStr);
                        l++;

						//console.log(htmlStr)
					}
					if(pageNum=="1") $("#pre").css("display","none");
					if(pageSize>l) $("#next").css("display","none");
					btnOn();

				}
			}
			else{
				alert("Failed to get staff list")
			}



		},
		error:function(){
			alert("Error occurred while fetching staff list")
		}
	})
}

function btnOn(){
	$("input").filter("#setStaff").on('click',function(event){
        setPosition(event,"2");
	});
	$("input").filter("#setManage").on('click',function(event){
		setPosition(event,"1");
	});
	$("input").filter("#setPwd").on('click',function(event){
        setPwd(event);
	});
	$("input").filter("#delUser").on('click',function(event){
		delUser(event);
	});
	$("input").filter("#setPageBtn").on('click',function( ){
		setPage( );
	})
}

function getPre(){
	pageNum=pageNum-1;
	getStaffList();
}

function getNext(){
	pageNum=pageNum+1;
	getStaffList();

}

function setPage(){

	if($("#inputPage").val()<0 || $("#inputPage").val()==0)
		alert("Please enter a valid page number");
	else{
		pageNum=$("#inputPage").val();
		getStaffList();
	}

}

function setPosition(event,alter){
	var userid=$(event.target).data("userid");
	var info;
	for(i in list){
		if(list[i].userid==userid){
			info=list[i];
		}
	}
	$.ajax({
		type:"POST",
		url:"../user/updateUser.do",
		dataType:"JSON",
		data:{
			"userid":info.userid,
			"power":alter
		},
		success:function(data){
			if(data.code==0){
				alert("Modification successful");
				getStaffList();
			}
			else
				alert("Modification failed")
		},
		error:function(){
			alert("Error occurred while modifying information");
		}
	})

}

function setPwd(event){
	var userid=$(event.target).data("userid");
	var info;
	for(i in list){
		if(list[i].userid==userid){
			info=list[i];
		}
	}
	info.password="111111";
	$.ajax({
		type:"POST",
		url:"../user/updateUser.do",
		dataType:"JSON",
		data:{
			"userid":info.userid,
			"password":info.password
		},
		success:function(data){
			if(data.code==0){
				alert("Password reset successful");
				getStaffList();
			}
			else
				alert("Password reset failed")
		},
		error:function(){
			alert("Error occurred while resetting password");
		}
	})
}

function delUser(event){
	var userid=$(event.target).data("userid");
	$.ajax({
		type:"POST",
		url:"../user/delUser.do",
		dataType:"JSON",
		data:{
			"userid":userid
		},
		success:function(data){
			if(data.code==0){
				alert("Deleted successfully");
				if(l==1)
					pageNum=pageNum-1;
				getStaffList();
			}
			else
				alert("Delete failed")
		},
		error:function(){
			alert("Error occurred while deleting");
		}
	})

}
